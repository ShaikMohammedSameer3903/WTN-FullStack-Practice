package com.wipro.day03.service;

import com.wipro.day03.dto.StudentSummaryDto;
import com.wipro.day03.entity.Course;
import com.wipro.day03.entity.Student;
import com.wipro.day03.repository.StudentRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;

@Service
@Transactional(readOnly = true)
public class StudentAdvancedService {

    private static final Set<String> ALLOWED_SORT_FIELDS = Set.of("studentId", "studentName", "marks", "department");

    private final StudentRepository studentRepository;

    public StudentAdvancedService(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    public Page<StudentSummaryDto> getStudents(int page, int size, String sortBy, String sortDir, String department) {
        String resolvedSortBy = ALLOWED_SORT_FIELDS.contains(sortBy) ? sortBy : "studentId";
        Sort sort = "desc".equalsIgnoreCase(sortDir)
                ? Sort.by(resolvedSortBy).descending()
                : Sort.by(resolvedSortBy).ascending();
        Pageable pageable = PageRequest.of(page, size, sort);

        Page<Student> result = (department != null && !department.isBlank())
                ? studentRepository.findByDepartmentIgnoreCase(department.trim(), pageable)
                : studentRepository.findAll(pageable);

        return result.map(this::toDto);
    }

    public List<StudentSummaryDto> getTopPerformers(int minMarks) {
        return studentRepository.findTopPerformers(minMarks).stream().map(this::toDto).toList();
    }

    public List<StudentSummaryDto> getStudentsByCity(String city) {
        return studentRepository.findStudentsByCity(city).stream().map(this::toDto).toList();
    }

    public List<StudentSummaryDto> getStudentsByCourseCode(String courseCode) {
        return studentRepository.findStudentsByCourseCode(courseCode).stream().map(this::toDto).toList();
    }

    public Page<StudentSummaryDto> searchByName(String keyword, int page, int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("studentName").ascending());
        return studentRepository.searchByNamePaginated(keyword, pageable).map(this::toDto);
    }

    public List<Map<String, Object>> getDepartmentSummary() {
        return studentRepository.findDepartmentMarksSummary().stream()
                .map(row -> {
                    Map<String, Object> item = new LinkedHashMap<>();
                    item.put("department", row[0]);
                    item.put("averageMarks", Math.round(((Number) row[1]).doubleValue() * 100.0) / 100.0);
                    item.put("studentCount", ((Number) row[2]).longValue());
                    return item;
                })
                .toList();
    }

    private StudentSummaryDto toDto(Student student) {
        String city = student.getAddress() != null ? student.getAddress().getCity() : null;
        List<String> courseCodes = student.getCourses().stream()
                .map(Course::getCourseCode)
                .sorted()
                .toList();
        return new StudentSummaryDto(
                student.getStudentId(),
                student.getStudentName(),
                student.getDepartment(),
                student.getEmail(),
                student.getMarks(),
                city,
                courseCodes
        );
    }
}
