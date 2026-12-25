package com.wipro.courseservice;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
@Transactional(readOnly = true)
public class CourseService {

    private final CourseRepository repo;

    public CourseService(CourseRepository repo) {
        this.repo = repo;
    }

    @Transactional
    public CourseDto.Response create(CourseDto.Request req) {
        if (repo.existsByCodeIgnoreCase(req.code())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Course code already exists: " + req.code());
        }
        return CourseDto.Response.from(repo.save(new Course(req.code(), req.title(), req.credits(), req.department())));
    }

    public List<CourseDto.Response> findAll() {
        return repo.findAll().stream().map(CourseDto.Response::from).toList();
    }

    public CourseDto.Response findById(Long id) {
        return repo.findById(id)
                .map(CourseDto.Response::from)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Course not found: " + id));
    }
}
