package com.wipro.marksservice;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * REST endpoints for independent Marks Microservice (port 8083).
 */
@RestController
@RequestMapping("/api/marks")
public class MarksController {

    private final MarksService marksService;

    public MarksController(MarksService marksService) {
        this.marksService = marksService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public MarksDto.Response create(@Valid @RequestBody MarksDto.Request request) {
        return marksService.create(request);
    }

    @GetMapping
    public List<MarksDto.Response> findAll() {
        return marksService.findAll();
    }

    @GetMapping("/{id}")
    public MarksDto.Response findById(@PathVariable Long id) {
        return marksService.findById(id);
    }

    @GetMapping("/student/{studentId}")
    public List<MarksDto.Response> findByStudentId(@PathVariable Long studentId) {
        return marksService.findByStudentId(studentId);
    }

    @GetMapping("/course/{courseId}")
    public List<MarksDto.Response> findByCourseId(@PathVariable Long courseId) {
        return marksService.findByCourseId(courseId);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        marksService.delete(id);
    }
}
