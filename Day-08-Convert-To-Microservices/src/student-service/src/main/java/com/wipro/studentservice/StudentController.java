package com.wipro.studentservice;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * REST endpoints for independent Student Microservice (port 8081).
 */
@RestController
@RequestMapping("/api/students")
public class StudentController {

    private final StudentService studentService;

    public StudentController(StudentService studentService) {
        this.studentService = studentService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public StudentDto.Response create(@Valid @RequestBody StudentDto.Request request) {
        return studentService.create(request);
    }

    @GetMapping
    public List<StudentDto.Response> findAll(@RequestParam(required = false) String department) {
        if (department != null && !department.isBlank()) {
            return studentService.findAll().stream()
                    .filter(s -> s.department().equalsIgnoreCase(department))
                    .toList();
        }
        return studentService.findAll();
    }

    @GetMapping("/{id}")
    public StudentDto.Response findById(@PathVariable Long id) {
        return studentService.findById(id);
    }

    @PutMapping("/{id}")
    public StudentDto.Response update(@PathVariable Long id, @Valid @RequestBody StudentDto.Request request) {
        return studentService.update(id, request);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        studentService.delete(id);
    }
}
