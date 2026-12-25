package com.wipro.capstone.student.service;

import com.wipro.capstone.student.client.CourseClient;
import com.wipro.capstone.student.dto.CourseSummaryDto;
import io.github.resilience4j.circuitbreaker.annotation.CircuitBreaker;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 * Wraps OpenFeign calls to COURSE-SERVICE with Resilience4J CircuitBreaker
 * so Student Service degrades gracefully when Course Service is unavailable.
 */
@Service
public class CourseIntegrationService {

    private static final Logger log = LoggerFactory.getLogger(CourseIntegrationService.class);

    private final CourseClient courseClient;

    public CourseIntegrationService(CourseClient courseClient) {
        this.courseClient = courseClient;
    }

    public record CourseFetchResult(List<CourseSummaryDto> courses, boolean fallbackUsed, String notice) {}

    @CircuitBreaker(name = "courseService", fallbackMethod = "getCoursesFallback")
    public CourseFetchResult fetchDepartmentCourses(String department, String authorizationHeader) {
        List<CourseSummaryDto> courses = courseClient.getCoursesByDepartment(department, authorizationHeader);
        return new CourseFetchResult(courses, false, "Live course catalog loaded from course-service");
    }

    @SuppressWarnings("unused")
    public CourseFetchResult getCoursesFallback(String department, String authorizationHeader, Throwable ex) {
        log.warn("CircuitBreaker fallback activated for course-service (department={}): {}", department, ex.getMessage());
        return new CourseFetchResult(
                List.of(),
                true,
                "Course catalog temporarily unavailable (Resilience4J fallback active)"
        );
    }
}
