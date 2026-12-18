package com.wipro.studentmanagement.service;

import com.wipro.studentmanagement.dto.StudentRequest;
import com.wipro.studentmanagement.dto.StudentResponse;
import com.wipro.studentmanagement.entity.Student;
import com.wipro.studentmanagement.exception.DuplicateStudentException;
import com.wipro.studentmanagement.exception.StudentNotFoundException;
import com.wipro.studentmanagement.mapper.StudentMapper;
import com.wipro.studentmanagement.repository.StudentRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class StudentService {

    private final StudentRepository studentRepository;
    private final StudentMapper studentMapper;

    public StudentService(StudentRepository studentRepository, StudentMapper studentMapper) {
        this.studentRepository = studentRepository;
        this.studentMapper = studentMapper;
    }

    public StudentResponse createStudent(StudentRequest request) {
        String normalizedEmail = request.getEmail().trim().toLowerCase();
        if (studentRepository.existsByEmail(normalizedEmail)) {
            throw new DuplicateStudentException("A student with email '" + normalizedEmail + "' already exists.");
        }
        Student student = studentMapper.toEntity(request);
        Student saved = studentRepository.save(student);
        return studentMapper.toResponse(saved);
    }

    public Page<StudentResponse> getAllStudents(int page, int size, String sortBy, String sortDir) {
        Sort sort = sortDir.equalsIgnoreCase("desc")
                ? Sort.by(sortBy).descending()
                : Sort.by(sortBy).ascending();
        Pageable pageable = PageRequest.of(page, size, sort);
        return studentRepository.findAll(pageable).map(studentMapper::toResponse);
    }

    public StudentResponse getStudentById(Long id) {
        Student student = studentRepository.findById(id)
                .orElseThrow(() -> new StudentNotFoundException(id));
        return studentMapper.toResponse(student);
    }

    public StudentResponse updateStudent(Long id, StudentRequest request) {
        Student existing = studentRepository.findById(id)
                .orElseThrow(() -> new StudentNotFoundException(id));

        String normalizedEmail = request.getEmail().trim().toLowerCase();
        if (!existing.getEmail().equalsIgnoreCase(normalizedEmail)
                && studentRepository.existsByEmail(normalizedEmail)) {
            throw new DuplicateStudentException("A student with email '" + normalizedEmail + "' already exists.");
        }

        studentMapper.updateEntity(existing, request);
        Student updated = studentRepository.save(existing);
        return studentMapper.toResponse(updated);
    }

    public void deleteStudent(Long id) {
        if (!studentRepository.existsById(id)) {
            throw new StudentNotFoundException(id);
        }
        studentRepository.deleteById(id);
    }

    public List<StudentResponse> searchStudents(String name) {
        return studentRepository.findByStudentNameContainingIgnoreCase(name)
                .stream()
                .map(studentMapper::toResponse)
                .toList();
    }

    public List<StudentResponse> getStudentsByDepartment(String department) {
        return studentRepository.findByDepartment(department)
                .stream()
                .map(studentMapper::toResponse)
                .toList();
    }

    public List<StudentResponse> getStudentsByMarks(Integer marks) {
        return studentRepository.findByMarksGreaterThan(marks)
                .stream()
                .map(studentMapper::toResponse)
                .toList();
    }
}
