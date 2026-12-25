package com.wipro.day06.controller;

import com.wipro.day06.dto.ErrorResponse;
import com.wipro.day06.dto.StudentRequest;
import com.wipro.day06.dto.StudentResponse;
import com.wipro.day06.service.StudentService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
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
@RequestMapping("/api/students")
@Tag(name = "Student Management", description = "CRUD and search APIs documented with OpenAPI 3 / Swagger")
public class StudentController {

    private final StudentService studentService;

    public StudentController(StudentService studentService) {
        this.studentService = studentService;
    }

    @Operation(
            summary = "Register a new student",
            description = "Creates a new student record after validating fields and checking email uniqueness."
    )
    @ApiResponses({
            @ApiResponse(responseCode = "201", description = "Student created successfully",
                    content = @Content(schema = @Schema(implementation = StudentResponse.class))),
            @ApiResponse(responseCode = "400", description = "Validation failed for request payload",
                    content = @Content(schema = @Schema(implementation = ErrorResponse.class))),
            @ApiResponse(responseCode = "409", description = "A student with the given email already exists",
                    content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    })
    @PostMapping
    public ResponseEntity<StudentResponse> createStudent(
            @io.swagger.v3.oas.annotations.parameters.RequestBody(
                    description = "Student details to persist",
                    required = true,
                    content = @Content(schema = @Schema(implementation = StudentRequest.class))
            )
            @Valid @RequestBody StudentRequest request) {
        return new ResponseEntity<>(studentService.createStudent(request), HttpStatus.CREATED);
    }

    @Operation(
            summary = "List students with pagination, sorting, and optional department filter",
            description = "Returns a paginated list of students ordered by the requested field."
    )
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Paginated student records returned successfully")
    })
    @GetMapping
    public ResponseEntity<Page<StudentResponse>> getStudents(
            @Parameter(description = "Zero-based page index", example = "0")
            @RequestParam(defaultValue = "0") int page,
            @Parameter(description = "Page size", example = "10")
            @RequestParam(defaultValue = "10") int size,
            @Parameter(description = "Field name to sort by (e.g., studentId, studentName, marks)", example = "studentId")
            @RequestParam(defaultValue = "studentId") String sortBy,
            @Parameter(description = "Optional department filter (e.g., CSE, ECE)", example = "CSE")
            @RequestParam(required = false) String department) {
        return ResponseEntity.ok(studentService.getStudents(page, size, sortBy, department));
    }

    @Operation(
            summary = "Get student by ID",
            description = "Fetches a single student record using its unique primary key."
    )
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Student found",
                    content = @Content(schema = @Schema(implementation = StudentResponse.class))),
            @ApiResponse(responseCode = "404", description = "Student not found with the specified ID",
                    content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    })
    @GetMapping("/{id}")
    public ResponseEntity<StudentResponse> getStudentById(
            @Parameter(description = "Unique student ID", example = "1", required = true)
            @PathVariable Long id) {
        return ResponseEntity.ok(studentService.getStudentById(id));
    }

    @Operation(
            summary = "Update an existing student",
            description = "Updates student name, department, email, and marks for an existing student ID."
    )
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Student updated successfully",
                    content = @Content(schema = @Schema(implementation = StudentResponse.class))),
            @ApiResponse(responseCode = "400", description = "Invalid input payload",
                    content = @Content(schema = @Schema(implementation = ErrorResponse.class))),
            @ApiResponse(responseCode = "404", description = "Student not found",
                    content = @Content(schema = @Schema(implementation = ErrorResponse.class))),
            @ApiResponse(responseCode = "409", description = "Email already belongs to another student",
                    content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    })
    @PutMapping("/{id}")
    public ResponseEntity<StudentResponse> updateStudent(
            @Parameter(description = "Unique student ID to update", example = "1", required = true)
            @PathVariable Long id,
            @Valid @RequestBody StudentRequest request) {
        return ResponseEntity.ok(studentService.updateStudent(id, request));
    }

    @Operation(
            summary = "Delete a student",
            description = "Removes a student record permanently by ID."
    )
    @ApiResponses({
            @ApiResponse(responseCode = "204", description = "Student deleted successfully"),
            @ApiResponse(responseCode = "404", description = "Student not found",
                    content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    })
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteStudent(
            @Parameter(description = "Unique student ID to delete", example = "1", required = true)
            @PathVariable Long id) {
        studentService.deleteStudent(id);
        return ResponseEntity.noContent().build();
    }

    @Operation(
            summary = "Search students by name",
            description = "Performs a case-insensitive substring search on studentName."
    )
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Matching student list returned")
    })
    @GetMapping("/search")
    public ResponseEntity<List<StudentResponse>> searchByName(
            @Parameter(description = "Partial or full student name to match", example = "Aarav", required = true)
            @RequestParam String name) {
        return ResponseEntity.ok(studentService.searchByName(name));
    }
}
