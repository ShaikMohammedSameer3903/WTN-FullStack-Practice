package com.wipro.courseservice;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * REST endpoints for independent Course Microservice (port 8082).
 */
@RestController
@RequestMapping("/api/courses")
public class CourseController {

    private final CourseService courseService;

    public CourseController(CourseService courseService) {
        this.courseService = courseService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public CourseDto.Response create(@Valid @RequestBody CourseDto.Request request) {
        return courseService.create(request);
    }

    @GetMapping
    public List<CourseDto.Response> findAll(@RequestParam(required = false) String department) {
        return courseService.findAll(department);
    }

    @GetMapping("/{id}")
    public CourseDto.Response findById(@PathVariable Long id) {
        return courseService.findById(id);
    }

    @PutMapping("/{id}")
    public CourseDto.Response update(@PathVariable Long id, @Valid @RequestBody CourseDto.Request request) {
        return courseService.update(id, request);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        courseService.delete(id);
    }
}
