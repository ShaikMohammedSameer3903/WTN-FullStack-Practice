package com.wipro.courseservice;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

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
    public List<CourseDto.Response> findAll() {
        return courseService.findAll();
    }

    @GetMapping("/{id}")
    public CourseDto.Response findById(@PathVariable Long id) {
        return courseService.findById(id);
    }
}
