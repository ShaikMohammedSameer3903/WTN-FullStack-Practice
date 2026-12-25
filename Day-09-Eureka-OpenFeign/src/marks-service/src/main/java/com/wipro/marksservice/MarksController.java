package com.wipro.marksservice;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/marks")
public class MarksController {

    private final MarksService marksService;

    public MarksController(MarksService marksService) {
        this.marksService = marksService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public MarksDto.EnrichedResponse create(@Valid @RequestBody MarksDto.Request request) {
        return marksService.recordMarks(request);
    }

    @GetMapping("/student/{studentId}")
    public List<MarksDto.EnrichedResponse> findByStudent(@PathVariable Long studentId) {
        return marksService.findByStudentId(studentId);
    }

    @GetMapping("/lb-check")
    public Map<String, String> checkLoadBalancer() {
        return marksService.checkStudentLoadBalancer();
    }
}
