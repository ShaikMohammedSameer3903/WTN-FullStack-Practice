package com.wipro.day11.controller;

import com.wipro.day11.client.CourseServiceClient;
import com.wipro.day11.dto.StudentCourseResponse;
import com.wipro.day11.dto.StudentDto;
import com.wipro.day11.exception.StudentNotFoundException;
import com.wipro.day11.service.StudentCourseService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.Collection;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class StudentCourseController {

    private final StudentCourseService studentCourseService;
    private final CourseServiceClient courseServiceClient;

    public StudentCourseController(
            StudentCourseService studentCourseService,
            CourseServiceClient courseServiceClient) {
        this.studentCourseService = studentCourseService;
        this.courseServiceClient = courseServiceClient;
    }

    @GetMapping("/students")
    public ResponseEntity<Collection<StudentDto>> getAllStudents() {
        return ResponseEntity.ok(studentCourseService.getAllStudents());
    }

    @GetMapping("/students/{id}/courses")
    public ResponseEntity<StudentCourseResponse> getStudentWithCourses(@PathVariable Long id) {
        return ResponseEntity.ok(studentCourseService.getStudentWithCourses(id));
    }

    @GetMapping("/circuit-breaker/status")
    public ResponseEntity<Map<String, Object>> getCircuitBreakerStatus() {
        return ResponseEntity.ok(studentCourseService.getCircuitBreakerStatus());
    }

    @GetMapping("/simulation/course-service")
    public ResponseEntity<Map<String, String>> getSimulationMode() {
        return ResponseEntity.ok(Map.of("mode", courseServiceClient.getSimulationMode().name()));
    }

    @PostMapping("/simulation/course-service")
    public ResponseEntity<Map<String, String>> setSimulationMode(
            @RequestParam CourseServiceClient.SimulationMode mode) {
        courseServiceClient.setSimulationMode(mode);
        return ResponseEntity.ok(Map.of("mode", courseServiceClient.getSimulationMode().name()));
    }

    @ExceptionHandler(StudentNotFoundException.class)
    public ResponseEntity<Map<String, String>> handleNotFound(StudentNotFoundException ex) {
        return ResponseEntity.status(HttpStatus.NOT_FOUND)
                .body(Map.of("error", "NOT_FOUND", "message", ex.getMessage()));
    }
}
