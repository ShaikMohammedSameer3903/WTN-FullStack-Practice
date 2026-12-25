package com.wipro.day03.controller;

import com.wipro.day03.dto.StudentSummaryDto;
import com.wipro.day03.service.StudentAdvancedService;
import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/advanced/students")
public class StudentAdvancedController {

    private final StudentAdvancedService studentAdvancedService;

    public StudentAdvancedController(StudentAdvancedService studentAdvancedService) {
        this.studentAdvancedService = studentAdvancedService;
    }

    @GetMapping
    public ResponseEntity<Page<StudentSummaryDto>> getPaginatedStudents(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "5") int size,
            @RequestParam(defaultValue = "studentName") String sortBy,
            @RequestParam(defaultValue = "asc") String sortDir,
            @RequestParam(required = false) String department) {
        return ResponseEntity.ok(studentAdvancedService.getStudents(page, size, sortBy, sortDir, department));
    }

    @GetMapping("/top-performers")
    public ResponseEntity<List<StudentSummaryDto>> getTopPerformers(@RequestParam(defaultValue = "85") int minMarks) {
        return ResponseEntity.ok(studentAdvancedService.getTopPerformers(minMarks));
    }

    @GetMapping("/by-city/{city}")
    public ResponseEntity<List<StudentSummaryDto>> getByCity(@PathVariable String city) {
        return ResponseEntity.ok(studentAdvancedService.getStudentsByCity(city));
    }

    @GetMapping("/by-course/{courseCode}")
    public ResponseEntity<List<StudentSummaryDto>> getByCourse(@PathVariable String courseCode) {
        return ResponseEntity.ok(studentAdvancedService.getStudentsByCourseCode(courseCode));
    }

    @GetMapping("/search")
    public ResponseEntity<Page<StudentSummaryDto>> searchByName(
            @RequestParam String keyword,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "5") int size) {
        return ResponseEntity.ok(studentAdvancedService.searchByName(keyword, page, size));
    }

    @GetMapping("/department-summary")
    public ResponseEntity<List<Map<String, Object>>> getDepartmentSummary() {
        return ResponseEntity.ok(studentAdvancedService.getDepartmentSummary());
    }
}
