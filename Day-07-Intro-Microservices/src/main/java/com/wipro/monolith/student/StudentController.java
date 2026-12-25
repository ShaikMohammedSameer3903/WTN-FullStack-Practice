package com.wipro.monolith.student;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

/**
 * REST endpoints for the Student module.
 */
@RestController
@RequestMapping("/api/students")
public class StudentController {

    private final StudentService studentService;

    public StudentController(StudentService studentService) {
        this.studentService = studentService;
    }

    @PostMapping
    public ResponseEntity<StudentDto.Response> create(@Valid @RequestBody StudentDto.Request request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(studentService.create(request));
    }

    @GetMapping
    public List<StudentDto.Response> findAll() {
        return studentService.findAll();
    }

    @GetMapping("/{id}")
    public StudentDto.Response findById(@PathVariable Long id) {
        return studentService.findById(id);
    }

    @GetMapping("/department/{departmentId}")
    public List<StudentDto.Response> findByDepartment(@PathVariable Long departmentId) {
        return studentService.findByDepartment(departmentId);
    }
}
