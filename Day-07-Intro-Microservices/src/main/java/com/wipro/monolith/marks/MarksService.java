package com.wipro.monolith.marks;

import com.wipro.monolith.course.Course;
import com.wipro.monolith.course.CourseService;
import com.wipro.monolith.student.Student;
import com.wipro.monolith.student.StudentService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/**
 * Business logic for the Marks module. Directly couples to StudentService and CourseService.
 */
@Service
@Transactional(readOnly = true)
public class MarksService {

    private final MarksRepository marksRepository;
    private final StudentService studentService;
    private final CourseService courseService;

    public MarksService(MarksRepository marksRepository,
                        StudentService studentService,
                        CourseService courseService) {
        this.marksRepository = marksRepository;
        this.studentService = studentService;
        this.courseService = courseService;
    }

    @Transactional
    public MarksDto.Response recordMarks(MarksDto.Request request) {
        Student student = studentService.getEntityById(request.studentId());
        Course course = courseService.getEntityById(request.courseId());
        Marks saved = marksRepository.save(new Marks(student, course, request.score(), request.semester()));
        return MarksDto.Response.from(saved);
    }

    public List<MarksDto.Response> findAll() {
        return marksRepository.findAll().stream()
                .map(MarksDto.Response::from)
                .toList();
    }

    public List<MarksDto.Response> findByStudent(Long studentId) {
        studentService.getEntityById(studentId);
        return marksRepository.findByStudentId(studentId).stream()
                .map(MarksDto.Response::from)
                .toList();
    }
}
