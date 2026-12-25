package com.wipro.day11.service;

import com.wipro.day11.client.CourseServiceClient;
import com.wipro.day11.dto.CourseDto;
import com.wipro.day11.dto.StudentCourseResponse;
import com.wipro.day11.dto.StudentDto;
import com.wipro.day11.exception.StudentNotFoundException;
import io.github.resilience4j.circuitbreaker.CircuitBreaker;
import io.github.resilience4j.circuitbreaker.CircuitBreakerRegistry;
import org.springframework.stereotype.Service;

import java.util.Collection;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class StudentCourseService {

    public static final String COURSE_CB = "courseService";

    private final CourseServiceClient courseServiceClient;
    private final CircuitBreakerRegistry circuitBreakerRegistry;
    private final Map<Long, StudentDto> students = new ConcurrentHashMap<>();

    public StudentCourseService(
            CourseServiceClient courseServiceClient,
            CircuitBreakerRegistry circuitBreakerRegistry) {
        this.courseServiceClient = courseServiceClient;
        this.circuitBreakerRegistry = circuitBreakerRegistry;
        seedStudents();
    }

    private void seedStudents() {
        students.put(1L, new StudentDto(1L, "WTN-101", "Aarav Sharma", "CSE"));
        students.put(2L, new StudentDto(2L, "WTN-102", "Diya Patel", "ECE"));
        students.put(3L, new StudentDto(3L, "WTN-103", "Rohan Verma", "IT"));
    }

    public Collection<StudentDto> getAllStudents() {
        return students.values();
    }

    @io.github.resilience4j.circuitbreaker.annotation.CircuitBreaker(
            name = COURSE_CB,
            fallbackMethod = "getCoursesFallback"
    )
    public StudentCourseResponse getStudentWithCourses(Long studentId) {
        StudentDto student = findStudentOrThrow(studentId);
        List<CourseDto> courses = courseServiceClient.getCoursesByDepartment(student.department());
        String state = currentCircuitState();
        return new StudentCourseResponse(
                student,
                courses,
                false,
                state,
                "Fetched live courses from Course Service"
        );
    }

    public StudentCourseResponse getCoursesFallback(Long studentId, Throwable ex) {
        StudentDto student = findStudentOrThrow(studentId);
        String state = currentCircuitState();
        List<CourseDto> cachedCourses = List.of(
                new CourseDto(0L, "FALLBACK-101", "Core Engineering Foundations (Cached)", 3)
        );
        return new StudentCourseResponse(
                student,
                cachedCourses,
                true,
                state,
                "Course Service unavailable (" + ex.getClass().getSimpleName() + "): returning fallback courses"
        );
    }

    public Map<String, Object> getCircuitBreakerStatus() {
        CircuitBreaker cb = circuitBreakerRegistry.circuitBreaker(COURSE_CB);
        CircuitBreaker.Metrics metrics = cb.getMetrics();
        return Map.of(
                "name", cb.getName(),
                "state", cb.getState().name(),
                "failureRate", metrics.getFailureRate(),
                "bufferedCalls", metrics.getNumberOfBufferedCalls(),
                "failedCalls", metrics.getNumberOfFailedCalls(),
                "successfulCalls", metrics.getNumberOfSuccessfulCalls(),
                "notPermittedCalls", metrics.getNumberOfNotPermittedCalls()
        );
    }

    private StudentDto findStudentOrThrow(Long studentId) {
        StudentDto student = students.get(studentId);
        if (student == null) {
            throw new StudentNotFoundException(studentId);
        }
        return student;
    }

    private String currentCircuitState() {
        return circuitBreakerRegistry.circuitBreaker(COURSE_CB).getState().name();
    }
}
