package com.wipro.studentmanagement.controller;

import com.wipro.studentmanagement.dto.StudentRequest;
import com.wipro.studentmanagement.dto.StudentResponse;
import com.wipro.studentmanagement.dto.StudentStatsResponse;
import com.wipro.studentmanagement.service.StudentService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping({"/api/students", "/students"})
@Tag(name = "Students", description = "Endpoints for managing student records")
public class StudentController {

    private final StudentService studentService;

    public StudentController(StudentService studentService) {
        this.studentService = studentService;
    }

    @Operation(summary = "Register a new student")
    @ApiResponses({
        @ApiResponse(responseCode = "201", description = "Student registered successfully"),
        @ApiResponse(responseCode = "400", description = "Invalid student input"),
        @ApiResponse(responseCode = "409", description = "Email already exists")
    })
    @PostMapping
    public ResponseEntity<StudentResponse> createStudent(@Valid @RequestBody StudentRequest request) {
        StudentResponse created = studentService.createStudent(request);
        return new ResponseEntity<>(created, HttpStatus.CREATED);
    }

    @Operation(summary = "Get all students with pagination and sorting")
    @ApiResponse(responseCode = "200", description = "List of students retrieved")
    @GetMapping
    public ResponseEntity<Page<StudentResponse>> getAllStudents(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "studentId") String sortBy,
            @RequestParam(defaultValue = "asc") String sortDir) {
        return ResponseEntity.ok(studentService.getAllStudents(page, size, sortBy, sortDir));
    }

    @Operation(summary = "Get aggregated student statistics for the dashboard")
    @ApiResponse(responseCode = "200", description = "Student statistics retrieved")
    @GetMapping("/stats")
    public ResponseEntity<StudentStatsResponse> getStudentStats() {
        return ResponseEntity.ok(studentService.getStudentStats());
    }

    @Operation(summary = "Get a student by ID")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "Student found"),
        @ApiResponse(responseCode = "404", description = "Student not found")
    })
    @GetMapping("/{id}")
    public ResponseEntity<StudentResponse> getStudentById(@PathVariable Long id) {
        return ResponseEntity.ok(studentService.getStudentById(id));
    }

    @Operation(summary = "Update an existing student")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "Student updated"),
        @ApiResponse(responseCode = "400", description = "Invalid input"),
        @ApiResponse(responseCode = "404", description = "Student not found"),
        @ApiResponse(responseCode = "409", description = "Duplicate email")
    })
    @PutMapping("/{id}")
    public ResponseEntity<StudentResponse> updateStudent(
            @PathVariable Long id,
            @Valid @RequestBody StudentRequest request) {
        return ResponseEntity.ok(studentService.updateStudent(id, request));
    }

    @Operation(summary = "Delete a student by ID")
    @ApiResponses({
        @ApiResponse(responseCode = "204", description = "Student deleted"),
        @ApiResponse(responseCode = "404", description = "Student not found")
    })
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteStudent(@PathVariable Long id) {
        studentService.deleteStudent(id);
        return ResponseEntity.noContent().build();
    }

    @Operation(summary = "Search students by name (case-insensitive)")
    @GetMapping("/search")
    public ResponseEntity<List<StudentResponse>> searchStudents(@RequestParam String name) {
        return ResponseEntity.ok(studentService.searchStudents(name));
    }

    @Operation(summary = "Filter students by department")
    @GetMapping("/department/{department}")
    public ResponseEntity<List<StudentResponse>> getByDepartment(@PathVariable String department) {
        return ResponseEntity.ok(studentService.getStudentsByDepartment(department));
    }

    @Operation(summary = "Find students with marks greater than a threshold")
    @GetMapping("/marks-greater-than")
    public ResponseEntity<List<StudentResponse>> getByMarksGreaterThan(@RequestParam Integer marks) {
        return ResponseEntity.ok(studentService.getStudentsByMarks(marks));
    }
}
