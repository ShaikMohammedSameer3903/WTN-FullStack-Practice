package com.wipro.day06.service;

import com.wipro.day06.dto.StudentRequest;
import com.wipro.day06.dto.StudentResponse;
import com.wipro.day06.entity.Student;
import com.wipro.day06.exception.DuplicateStudentException;
import com.wipro.day06.exception.StudentNotFoundException;
import com.wipro.day06.repository.StudentRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class StudentService {

    private final StudentRepository studentRepository;

    public StudentService(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    public StudentResponse createStudent(StudentRequest request) {
        String email = request.getEmail().trim().toLowerCase();
        if (studentRepository.existsByEmailIgnoreCase(email)) {
            throw new DuplicateStudentException("Student already exists with email: " + email);
        }
        Student saved = studentRepository.save(new Student(
                null,
                request.getStudentName().trim(),
                request.getDepartment().trim(),
                email,
                request.getMarks()
        ));
        return toResponse(saved);
    }

    public Page<StudentResponse> getStudents(int page, int size, String sortBy, String department) {
        Pageable pageable = PageRequest.of(page, size, Sort.by(sortBy).ascending());
        Page<Student> result = (department != null && !department.isBlank())
                ? studentRepository.findByDepartmentIgnoreCase(department.trim(), pageable)
                : studentRepository.findAll(pageable);
        return result.map(this::toResponse);
    }

    public StudentResponse getStudentById(Long id) {
        Student student = studentRepository.findById(id)
                .orElseThrow(() -> new StudentNotFoundException(id));
        return toResponse(student);
    }

    public StudentResponse updateStudent(Long id, StudentRequest request) {
        Student existing = studentRepository.findById(id)
                .orElseThrow(() -> new StudentNotFoundException(id));
        String email = request.getEmail().trim().toLowerCase();
        if (!existing.getEmail().equalsIgnoreCase(email) && studentRepository.existsByEmailIgnoreCase(email)) {
            throw new DuplicateStudentException("Student already exists with email: " + email);
        }
        existing.setStudentName(request.getStudentName().trim());
        existing.setDepartment(request.getDepartment().trim());
        existing.setEmail(email);
        existing.setMarks(request.getMarks());
        return toResponse(studentRepository.save(existing));
    }

    public void deleteStudent(Long id) {
        if (!studentRepository.existsById(id)) {
            throw new StudentNotFoundException(id);
        }
        studentRepository.deleteById(id);
    }

    public List<StudentResponse> searchByName(String name) {
        return studentRepository.findByStudentNameContainingIgnoreCase(name.trim())
                .stream()
                .map(this::toResponse)
                .toList();
    }

    private StudentResponse toResponse(Student student) {
        return new StudentResponse(
                student.getStudentId(),
                student.getStudentName(),
                student.getDepartment(),
                student.getEmail(),
                student.getMarks()
        );
    }
}
