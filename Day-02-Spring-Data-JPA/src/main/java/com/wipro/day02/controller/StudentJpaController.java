package com.wipro.day02.controller;

import com.wipro.day02.entity.Student;
import com.wipro.day02.service.StudentJpaService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/jpa/students")
public class StudentJpaController {

    private final StudentJpaService studentService;

    public StudentJpaController(StudentJpaService studentService) {
        this.studentService = studentService;
    }

    @PostMapping
    public ResponseEntity<Student> create(@RequestBody Student student) {
        return new ResponseEntity<>(studentService.saveStudent(student), HttpStatus.CREATED);
    }

    @GetMapping
    public ResponseEntity<List<Student>> getAll() {
        return ResponseEntity.ok(studentService.getAllStudents());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Student> getById(@PathVariable Long id) {
        return studentService.getStudentById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        studentService.deleteStudent(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/department/{department}")
    public ResponseEntity<List<Student>> getByDepartment(@PathVariable String department) {
        return ResponseEntity.ok(studentService.getByDepartment(department));
    }

    @GetMapping("/name/{name}")
    public ResponseEntity<List<Student>> getByName(@PathVariable String name) {
        return ResponseEntity.ok(studentService.getByStudentName(name));
    }

    @GetMapping("/marks-greater-than/{marks}")
    public ResponseEntity<List<Student>> getByMarksGreaterThan(@PathVariable Integer marks) {
        return ResponseEntity.ok(studentService.getByMarksGreaterThan(marks));
    }
}
