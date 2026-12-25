package com.wipro.studentservice;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
@Transactional(readOnly = true)
public class StudentService {

    private final StudentRepository repo;

    public StudentService(StudentRepository repo) {
        this.repo = repo;
    }

    @Transactional
    public StudentDto.Response create(StudentDto.Request req) {
        if (repo.existsByEmailIgnoreCase(req.email())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Email already registered: " + req.email());
        }
        return StudentDto.Response.from(repo.save(new Student(req.name(), req.email(), req.department())));
    }

    public List<StudentDto.Response> findAll() {
        return repo.findAll().stream().map(StudentDto.Response::from).toList();
    }

    public StudentDto.Response findById(Long id) {
        return repo.findById(id)
                .map(StudentDto.Response::from)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Student not found: " + id));
    }

    @Transactional
    public void delete(Long id) {
        if (!repo.existsById(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Student not found: " + id);
        }
        repo.deleteById(id);
    }
}
