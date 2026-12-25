package com.wipro.studentservice;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

/**
 * Service layer for Student Service.
 */
@Service
@Transactional(readOnly = true)
public class StudentService {

    private final StudentRepository studentRepository;

    public StudentService(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    @Transactional
    public StudentDto.Response create(StudentDto.Request request) {
        if (studentRepository.existsByEmailIgnoreCase(request.email())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Email already registered: " + request.email());
        }
        Student saved = studentRepository.save(new Student(request.name(), request.email(), request.department()));
        return StudentDto.Response.from(saved);
    }

    public List<StudentDto.Response> findAll() {
        return studentRepository.findAll().stream().map(StudentDto.Response::from).toList();
    }

    public StudentDto.Response findById(Long id) {
        Student student = studentRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Student not found: " + id));
        return StudentDto.Response.from(student);
    }

    @Transactional
    public StudentDto.Response update(Long id, StudentDto.Request request) {
        Student student = studentRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Student not found: " + id));
        student.setName(request.name());
        student.setEmail(request.email());
        student.setDepartment(request.department());
        return StudentDto.Response.from(studentRepository.save(student));
    }

    @Transactional
    public void delete(Long id) {
        if (!studentRepository.existsById(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Student not found: " + id);
        }
        studentRepository.deleteById(id);
    }
}
