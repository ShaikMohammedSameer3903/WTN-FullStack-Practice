package com.wipro.studentservice;

import jakarta.validation.Valid;
import org.springframework.core.env.Environment;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/students")
public class StudentController {

    private final StudentService studentService;
    private final Environment environment;

    public StudentController(StudentService studentService, Environment environment) {
        this.studentService = studentService;
        this.environment = environment;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public StudentDto.Response create(@Valid @RequestBody StudentDto.Request request) {
        return studentService.create(request);
    }

    @GetMapping
    public List<StudentDto.Response> findAll() {
        return studentService.findAll();
    }

    @GetMapping("/{id}")
    public StudentDto.Response findById(@PathVariable Long id) {
        return studentService.findById(id);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        studentService.delete(id);
    }

    @GetMapping("/instance-info")
    public Map<String, String> instanceInfo() {
        return Map.of(
                "service", environment.getProperty("spring.application.name", "student-service"),
                "port", environment.getProperty("local.server.port",
                        environment.getProperty("server.port", "8081"))
        );
    }
}
