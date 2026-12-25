package com.wipro.capstone.marks.controller;

import com.wipro.capstone.marks.dto.MarkRequest;
import com.wipro.capstone.marks.dto.MarkResponse;
import com.wipro.capstone.marks.dto.NotificationResponse;
import com.wipro.capstone.marks.dto.StudentMarksSummaryResponse;
import com.wipro.capstone.marks.service.MarksService;
import com.wipro.capstone.marks.service.NotificationHandlerService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/marks")
@Tag(name = "Marks & Notifications", description = "Marks CRUD, GPA/Pass summary, and Kafka registration notifications")
public class MarksController {

    private final MarksService marksService;
    private final NotificationHandlerService notificationHandlerService;

    public MarksController(MarksService marksService, NotificationHandlerService notificationHandlerService) {
        this.marksService = marksService;
        this.notificationHandlerService = notificationHandlerService;
    }

    @GetMapping
    @Operation(summary = "List mark records with optional studentId or courseId filter")
    @PreAuthorize("hasAnyRole('ADMIN', 'FACULTY', 'STUDENT')")
    public ResponseEntity<List<MarkResponse>> getMarks(
            @RequestParam(required = false) Long studentId,
            @RequestParam(required = false) Long courseId) {
        return ResponseEntity.ok(marksService.getMarks(studentId, courseId));
    }

    @GetMapping("/student/{studentId}")
    @Operation(summary = "Get all marks for a specific student")
    @PreAuthorize("hasAnyRole('ADMIN', 'FACULTY', 'STUDENT')")
    public ResponseEntity<List<MarkResponse>> getMarksByStudent(@PathVariable Long studentId) {
        return ResponseEntity.ok(marksService.getMarksByStudent(studentId));
    }

    @GetMapping("/student/{studentId}/summary")
    @Operation(summary = "Calculate aggregate percentage, grade, and PASS/FAIL status for a student")
    @PreAuthorize("hasAnyRole('ADMIN', 'FACULTY', 'STUDENT')")
    public ResponseEntity<StudentMarksSummaryResponse> getStudentSummary(@PathVariable Long studentId) {
        return ResponseEntity.ok(marksService.getStudentSummary(studentId));
    }

    @GetMapping("/notifications")
    @Operation(summary = "List Kafka StudentRegistrationEvent notifications (ADMIN or FACULTY)")
    @PreAuthorize("hasAnyRole('ADMIN', 'FACULTY')")
    public ResponseEntity<List<NotificationResponse>> getNotifications() {
        return ResponseEntity.ok(notificationHandlerService.getRecentNotifications());
    }

    @PostMapping
    @Operation(summary = "Record new student marks (ADMIN or FACULTY)")
    @PreAuthorize("hasAnyRole('ADMIN', 'FACULTY')")
    public ResponseEntity<MarkResponse> createMark(@Valid @RequestBody MarkRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(marksService.createMark(request));
    }

    @PutMapping("/{id}")
    @Operation(summary = "Update student marks (ADMIN or FACULTY)")
    @PreAuthorize("hasAnyRole('ADMIN', 'FACULTY')")
    public ResponseEntity<MarkResponse> updateMark(
            @PathVariable Long id,
            @Valid @RequestBody MarkRequest request) {
        return ResponseEntity.ok(marksService.updateMark(id, request));
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Delete a mark record (ADMIN only)")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> deleteMark(@PathVariable Long id) {
        marksService.deleteMark(id);
        return ResponseEntity.noContent().build();
    }
}
