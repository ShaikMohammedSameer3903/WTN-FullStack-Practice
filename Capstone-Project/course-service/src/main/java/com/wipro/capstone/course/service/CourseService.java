package com.wipro.capstone.course.service;

import com.wipro.capstone.course.dto.CourseRequest;
import com.wipro.capstone.course.dto.CourseResponse;
import com.wipro.capstone.course.entity.Course;
import com.wipro.capstone.course.exception.CourseNotFoundException;
import com.wipro.capstone.course.exception.DuplicateCourseException;
import com.wipro.capstone.course.repository.CourseRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class CourseService {

    private final CourseRepository courseRepository;

    public CourseService(CourseRepository courseRepository) {
        this.courseRepository = courseRepository;
    }

    @Transactional(readOnly = true)
    public List<CourseResponse> getAllCourses(String department, String search) {
        List<Course> courses;
        if (department != null && !department.isBlank()) {
            courses = courseRepository.findByDepartmentIgnoreCase(department.trim());
        } else if (search != null && !search.isBlank()) {
            String query = search.trim();
            courses = courseRepository
                    .findByCourseNameContainingIgnoreCaseOrCourseCodeContainingIgnoreCase(query, query);
        } else {
            courses = courseRepository.findAll();
        }
        return courses.stream().map(CourseResponse::from).toList();
    }

    @Transactional(readOnly = true)
    public CourseResponse getCourseById(Long id) {
        Course course = courseRepository.findById(id)
                .orElseThrow(() -> new CourseNotFoundException("Course not found with id: " + id));
        return CourseResponse.from(course);
    }

    @Transactional(readOnly = true)
    public CourseResponse getCourseByCode(String courseCode) {
        Course course = courseRepository.findByCourseCodeIgnoreCase(courseCode.trim())
                .orElseThrow(() -> new CourseNotFoundException("Course not found with code: " + courseCode));
        return CourseResponse.from(course);
    }

    @Transactional
    public CourseResponse createCourse(CourseRequest request) {
        String normalizedCode = request.courseCode().trim().toUpperCase();
        if (courseRepository.existsByCourseCodeIgnoreCase(normalizedCode)) {
            throw new DuplicateCourseException("Course already exists with code: " + normalizedCode);
        }
        Course course = new Course();
        applyRequest(course, request, normalizedCode);
        return CourseResponse.from(courseRepository.save(course));
    }

    @Transactional
    public CourseResponse updateCourse(Long id, CourseRequest request) {
        Course existing = courseRepository.findById(id)
                .orElseThrow(() -> new CourseNotFoundException("Course not found with id: " + id));
        String normalizedCode = request.courseCode().trim().toUpperCase();
        if (!existing.getCourseCode().equalsIgnoreCase(normalizedCode)
                && courseRepository.existsByCourseCodeIgnoreCase(normalizedCode)) {
            throw new DuplicateCourseException("Course already exists with code: " + normalizedCode);
        }
        applyRequest(existing, request, normalizedCode);
        return CourseResponse.from(courseRepository.save(existing));
    }

    @Transactional
    public void deleteCourse(Long id) {
        if (!courseRepository.existsById(id)) {
            throw new CourseNotFoundException("Course not found with id: " + id);
        }
        courseRepository.deleteById(id);
    }

    private void applyRequest(Course course, CourseRequest request, String normalizedCode) {
        course.setCourseCode(normalizedCode);
        course.setCourseName(request.courseName().trim());
        course.setDepartment(request.department().trim().toUpperCase());
        course.setCredits(request.credits());
        course.setInstructorName(request.instructorName().trim());
        course.setMaxCapacity(request.maxCapacity());
        course.setDescription(request.description() != null ? request.description().trim() : null);
    }
}
