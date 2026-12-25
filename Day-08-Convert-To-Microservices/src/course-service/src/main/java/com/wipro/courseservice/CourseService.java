package com.wipro.courseservice;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

/**
 * Service layer for Course Service.
 */
@Service
@Transactional(readOnly = true)
public class CourseService {

    private final CourseRepository courseRepository;

    public CourseService(CourseRepository courseRepository) {
        this.courseRepository = courseRepository;
    }

    @Transactional
    public CourseDto.Response create(CourseDto.Request request) {
        if (courseRepository.existsByCodeIgnoreCase(request.code())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Course code already exists: " + request.code());
        }
        Course saved = courseRepository.save(
                new Course(request.code(), request.title(), request.credits(), request.department())
        );
        return CourseDto.Response.from(saved);
    }

    public List<CourseDto.Response> findAll(String department) {
        List<Course> courses = (department != null && !department.isBlank())
                ? courseRepository.findByDepartmentIgnoreCase(department)
                : courseRepository.findAll();
        return courses.stream().map(CourseDto.Response::from).toList();
    }

    public CourseDto.Response findById(Long id) {
        Course course = courseRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Course not found: " + id));
        return CourseDto.Response.from(course);
    }

    @Transactional
    public CourseDto.Response update(Long id, CourseDto.Request request) {
        Course course = courseRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Course not found: " + id));
        course.setCode(request.code());
        course.setTitle(request.title());
        course.setCredits(request.credits());
        course.setDepartment(request.department());
        return CourseDto.Response.from(courseRepository.save(course));
    }

    @Transactional
    public void delete(Long id) {
        if (!courseRepository.existsById(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Course not found: " + id);
        }
        courseRepository.deleteById(id);
    }
}
