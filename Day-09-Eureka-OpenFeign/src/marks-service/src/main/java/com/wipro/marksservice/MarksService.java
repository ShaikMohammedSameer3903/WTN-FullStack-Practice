package com.wipro.marksservice;

import com.wipro.marksservice.client.CourseClient;
import com.wipro.marksservice.client.CourseSummary;
import com.wipro.marksservice.client.StudentClient;
import com.wipro.marksservice.client.StudentSummary;
import feign.FeignException;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.Map;

/**
 * Coordinates Marks persistence with OpenFeign calls to Student and Course services.
 */
@Service
@Transactional(readOnly = true)
public class MarksService {

    private final MarksRepository marksRepository;
    private final StudentClient studentClient;
    private final CourseClient courseClient;

    public MarksService(MarksRepository marksRepository, StudentClient studentClient, CourseClient courseClient) {
        this.marksRepository = marksRepository;
        this.studentClient = studentClient;
        this.courseClient = courseClient;
    }

    @Transactional
    public MarksDto.EnrichedResponse recordMarks(MarksDto.Request request) {
        StudentSummary student = fetchStudent(request.studentId());
        CourseSummary course = fetchCourse(request.courseId());
        Marks saved = marksRepository.save(
                new Marks(request.studentId(), request.courseId(), request.score(), request.semester())
        );
        return MarksDto.EnrichedResponse.of(saved, student, course);
    }

    public List<MarksDto.EnrichedResponse> findByStudentId(Long studentId) {
        StudentSummary student = fetchStudent(studentId);
        return marksRepository.findByStudentId(studentId).stream()
                .map(m -> MarksDto.EnrichedResponse.of(m, student, fetchCourse(m.getCourseId())))
                .toList();
    }

    public Map<String, String> checkStudentLoadBalancer() {
        return studentClient.getInstanceInfo();
    }

    private StudentSummary fetchStudent(Long studentId) {
        try {
            return studentClient.getStudentById(studentId);
        } catch (FeignException.NotFound ex) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Student not found via Feign: " + studentId);
        }
    }

    private CourseSummary fetchCourse(Long courseId) {
        try {
            return courseClient.getCourseById(courseId);
        } catch (FeignException.NotFound ex) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Course not found via Feign: " + courseId);
        }
    }
}
