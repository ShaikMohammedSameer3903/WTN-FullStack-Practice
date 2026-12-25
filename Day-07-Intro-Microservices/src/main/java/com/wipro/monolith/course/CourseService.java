package com.wipro.monolith.course;

import com.wipro.monolith.common.DuplicateResourceException;
import com.wipro.monolith.common.ResourceNotFoundException;
import com.wipro.monolith.department.Department;
import com.wipro.monolith.department.DepartmentService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/**
 * Business logic for the Course module. Depends directly on DepartmentService.
 */
@Service
@Transactional(readOnly = true)
public class CourseService {

    private final CourseRepository courseRepository;
    private final DepartmentService departmentService;

    public CourseService(CourseRepository courseRepository, DepartmentService departmentService) {
        this.courseRepository = courseRepository;
        this.departmentService = departmentService;
    }

    @Transactional
    public CourseDto.Response create(CourseDto.Request request) {
        if (courseRepository.existsByCodeIgnoreCase(request.code())) {
            throw new DuplicateResourceException("Course code already exists: " + request.code());
        }
        Department department = departmentService.getEntityById(request.departmentId());
        Course saved = courseRepository.save(
                new Course(request.code().toUpperCase(), request.title(), request.credits(), department)
        );
        return CourseDto.Response.from(saved);
    }

    public List<CourseDto.Response> findAll() {
        return courseRepository.findAll().stream()
                .map(CourseDto.Response::from)
                .toList();
    }

    public Course getEntityById(Long id) {
        return courseRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Course not found with id: " + id));
    }

    public CourseDto.Response findById(Long id) {
        return CourseDto.Response.from(getEntityById(id));
    }
}
