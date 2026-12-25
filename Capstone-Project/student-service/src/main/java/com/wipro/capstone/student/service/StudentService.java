package com.wipro.capstone.student.service;

import com.wipro.capstone.student.dto.*;
import com.wipro.capstone.student.entity.Student;
import com.wipro.capstone.student.event.StudentEventProducer;
import com.wipro.capstone.student.event.StudentRegistrationEvent;
import com.wipro.capstone.student.exception.DuplicateStudentException;
import com.wipro.capstone.student.exception.StudentNotFoundException;
import com.wipro.capstone.student.repository.StudentRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.LinkedHashMap;
import java.util.Map;
import java.util.UUID;

@Service
public class StudentService {

    private final StudentRepository studentRepository;
    private final StudentEventProducer studentEventProducer;
    private final CourseIntegrationService courseIntegrationService;

    public StudentService(
            StudentRepository studentRepository,
            StudentEventProducer studentEventProducer,
            CourseIntegrationService courseIntegrationService) {
        this.studentRepository = studentRepository;
        this.studentEventProducer = studentEventProducer;
        this.courseIntegrationService = courseIntegrationService;
    }

    @Transactional(readOnly = true)
    public Page<StudentResponse> getStudents(String department, String search, int page, int size, String sortBy, String sortDir) {
        Sort sort = "desc".equalsIgnoreCase(sortDir)
                ? Sort.by(sortBy).descending()
                : Sort.by(sortBy).ascending();
        Pageable pageable = PageRequest.of(page, size, sort);

        Page<Student> results;
        if (department != null && !department.isBlank()) {
            results = studentRepository.findByDepartmentIgnoreCase(department.trim(), pageable);
        } else if (search != null && !search.isBlank()) {
            String query = search.trim();
            results = studentRepository.findByStudentNameContainingIgnoreCaseOrRollNumberContainingIgnoreCase(
                    query, query, pageable);
        } else {
            results = studentRepository.findAll(pageable);
        }
        return results.map(StudentResponse::from);
    }

    @Transactional(readOnly = true)
    public StudentResponse getStudentById(Long id) {
        Student student = studentRepository.findById(id)
                .orElseThrow(() -> new StudentNotFoundException("Student not found with id: " + id));
        return StudentResponse.from(student);
    }

    @Transactional(readOnly = true)
    public StudentProfileResponse getStudentProfile(Long id, String authorizationHeader) {
        StudentResponse student = getStudentById(id);
        CourseIntegrationService.CourseFetchResult courseResult =
                courseIntegrationService.fetchDepartmentCourses(student.department(), authorizationHeader);

        return new StudentProfileResponse(
                student,
                courseResult.courses(),
                courseResult.fallbackUsed(),
                courseResult.notice()
        );
    }

    @Transactional
    public StudentResponse createStudent(StudentRequest request) {
        String normalizedEmail = request.email().trim().toLowerCase();
        String normalizedRoll = request.rollNumber().trim().toUpperCase();

        if (studentRepository.existsByEmailIgnoreCase(normalizedEmail)) {
            throw new DuplicateStudentException("Student already exists with email: " + normalizedEmail);
        }
        if (studentRepository.existsByRollNumberIgnoreCase(normalizedRoll)) {
            throw new DuplicateStudentException("Student already exists with roll number: " + normalizedRoll);
        }

        Student student = new Student();
        applyRequest(student, request, normalizedRoll, normalizedEmail);
        Student saved = studentRepository.save(student);

        StudentRegistrationEvent event = new StudentRegistrationEvent(
                UUID.randomUUID().toString(),
                "STUDENT_REGISTERED",
                saved.getStudentId(),
                saved.getRollNumber(),
                saved.getStudentName(),
                saved.getDepartment(),
                saved.getEmail(),
                saved.getMarks(),
                Instant.now()
        );
        studentEventProducer.publishStudentRegistered(event);

        return StudentResponse.from(saved);
    }

    @Transactional
    public StudentResponse updateStudent(Long id, StudentRequest request) {
        Student existing = studentRepository.findById(id)
                .orElseThrow(() -> new StudentNotFoundException("Student not found with id: " + id));

        String normalizedEmail = request.email().trim().toLowerCase();
        String normalizedRoll = request.rollNumber().trim().toUpperCase();

        if (!existing.getEmail().equalsIgnoreCase(normalizedEmail)
                && studentRepository.existsByEmailIgnoreCase(normalizedEmail)) {
            throw new DuplicateStudentException("Student already exists with email: " + normalizedEmail);
        }
        if (!existing.getRollNumber().equalsIgnoreCase(normalizedRoll)
                && studentRepository.existsByRollNumberIgnoreCase(normalizedRoll)) {
            throw new DuplicateStudentException("Student already exists with roll number: " + normalizedRoll);
        }

        applyRequest(existing, request, normalizedRoll, normalizedEmail);
        return StudentResponse.from(studentRepository.save(existing));
    }

    @Transactional
    public void deleteStudent(Long id) {
        if (!studentRepository.existsById(id)) {
            throw new StudentNotFoundException("Student not found with id: " + id);
        }
        studentRepository.deleteById(id);
    }

    @Transactional(readOnly = true)
    public StudentStatsResponse getStats() {
        long total = studentRepository.count();
        Double avg = studentRepository.findAverageMarks();
        long passed = studentRepository.countPassedStudents();

        Map<String, Long> deptCounts = new LinkedHashMap<>();
        for (Object[] row : studentRepository.countStudentsByDepartment()) {
            deptCounts.put(String.valueOf(row[0]), ((Number) row[1]).longValue());
        }
        double roundedAvg = avg != null ? Math.round(avg * 100.0) / 100.0 : 0.0;
        return new StudentStatsResponse(total, roundedAvg, passed, deptCounts);
    }

    private void applyRequest(Student student, StudentRequest request, String normalizedRoll, String normalizedEmail) {
        student.setRollNumber(normalizedRoll);
        student.setStudentName(request.studentName().trim());
        student.setDepartment(request.department().trim().toUpperCase());
        student.setEmail(normalizedEmail);
        student.setMarks(request.marks());
        student.setPhone(request.phone() != null ? request.phone().trim() : null);
    }
}
