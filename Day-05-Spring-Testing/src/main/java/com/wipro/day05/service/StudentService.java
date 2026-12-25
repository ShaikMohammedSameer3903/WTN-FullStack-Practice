package com.wipro.day05.service;

import com.wipro.day05.dto.StudentRequest;
import com.wipro.day05.entity.Student;
import com.wipro.day05.exception.DuplicateStudentException;
import com.wipro.day05.exception.StudentNotFoundException;
import com.wipro.day05.repository.StudentRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class StudentService {

    private final StudentRepository studentRepository;

    public StudentService(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    public Student createStudent(StudentRequest request) {
        String email = request.getEmail().trim().toLowerCase();
        if (studentRepository.existsByEmailIgnoreCase(email)) {
            throw new DuplicateStudentException("Student already exists with email: " + email);
        }
        Student student = new Student(
                null,
                request.getStudentName().trim(),
                request.getDepartment().trim(),
                email,
                request.getMarks()
        );
        return studentRepository.save(student);
    }

    public Student getStudentById(Long id) {
        return studentRepository.findById(id)
                .orElseThrow(() -> new StudentNotFoundException(id));
    }

    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    public Student updateStudent(Long id, StudentRequest request) {
        Student existing = getStudentById(id);
        existing.setStudentName(request.getStudentName().trim());
        existing.setDepartment(request.getDepartment().trim());
        existing.setEmail(request.getEmail().trim().toLowerCase());
        existing.setMarks(request.getMarks());
        return studentRepository.save(existing);
    }

    public void deleteStudent(Long id) {
        if (!studentRepository.existsById(id)) {
            throw new StudentNotFoundException(id);
        }
        studentRepository.deleteById(id);
    }
}
