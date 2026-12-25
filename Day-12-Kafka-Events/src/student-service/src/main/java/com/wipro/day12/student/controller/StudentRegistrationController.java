package com.wipro.day12.student.controller;

import com.wipro.day12.student.dto.StudentRegistrationRequest;
import com.wipro.day12.student.entity.Student;
import com.wipro.day12.student.event.StudentRegistrationEvent;
import com.wipro.day12.student.service.StudentRegistrationService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/students")
public class StudentRegistrationController {

    private final StudentRegistrationService registrationService;

    public StudentRegistrationController(StudentRegistrationService registrationService) {
        this.registrationService = registrationService;
    }

    @PostMapping("/register")
    public ResponseEntity<StudentRegistrationEvent> registerStudent(
            @Valid @RequestBody StudentRegistrationRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(registrationService.registerStudent(request));
    }

    @GetMapping
    public ResponseEntity<List<Student>> listStudents() {
        return ResponseEntity.ok(registrationService.findAllStudents());
    }
}
