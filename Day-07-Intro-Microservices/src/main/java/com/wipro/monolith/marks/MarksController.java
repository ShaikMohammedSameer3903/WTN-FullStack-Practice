package com.wipro.monolith.marks;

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
 * REST endpoints for the Marks module.
 */
@RestController
@RequestMapping("/api/marks")
public class MarksController {

    private final MarksService marksService;

    public MarksController(MarksService marksService) {
        this.marksService = marksService;
    }

    @PostMapping
    public ResponseEntity<MarksDto.Response> recordMarks(@Valid @RequestBody MarksDto.Request request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(marksService.recordMarks(request));
    }

    @GetMapping
    public List<MarksDto.Response> findAll() {
        return marksService.findAll();
    }

    @GetMapping("/student/{studentId}")
    public List<MarksDto.Response> findByStudent(@PathVariable Long studentId) {
        return marksService.findByStudent(studentId);
    }
}
