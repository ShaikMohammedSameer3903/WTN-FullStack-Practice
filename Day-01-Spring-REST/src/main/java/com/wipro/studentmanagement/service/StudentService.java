package com.wipro.studentmanagement.service;

import com.wipro.studentmanagement.dto.StudentRequest;
import com.wipro.studentmanagement.dto.StudentResponse;
import com.wipro.studentmanagement.dto.StudentStatsResponse;
import com.wipro.studentmanagement.entity.Student;
import com.wipro.studentmanagement.exception.DuplicateStudentException;
import com.wipro.studentmanagement.exception.StudentNotFoundException;
import com.wipro.studentmanagement.mapper.StudentMapper;
import com.wipro.studentmanagement.repository.StudentRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;

@Service
public class StudentService {

    private static final Set<String> ALLOWED_SORT_FIELDS = Set.of(
            "studentId", "studentName", "department", "email", "marks"
    );

    private final StudentRepository studentRepository;
    private final StudentMapper studentMapper;

    public StudentService(StudentRepository studentRepository, StudentMapper studentMapper) {
        this.studentRepository = studentRepository;
        this.studentMapper = studentMapper;
    }

    public StudentResponse createStudent(StudentRequest request) {
        String normalizedEmail = request.getEmail().trim().toLowerCase();
        if (studentRepository.existsByEmail(normalizedEmail)) {
            throw new DuplicateStudentException("A student with email '" + normalizedEmail + "' already exists.");
        }
        Student student = studentMapper.toEntity(request);
        Student saved = studentRepository.save(student);
        return studentMapper.toResponse(saved);
    }

    public Page<StudentResponse> getAllStudents(int page, int size, String sortBy, String sortDir) {
        if (page < 0 || size < 1) {
            throw new IllegalArgumentException("Page index must be >= 0 and page size must be >= 1.");
        }
        String resolvedSortBy = (sortBy == null || sortBy.isBlank()) ? "studentId" : sortBy.trim();
        if (!ALLOWED_SORT_FIELDS.contains(resolvedSortBy)) {
            throw new IllegalArgumentException("Invalid sort field: '" + resolvedSortBy + "'. Allowed fields: " + ALLOWED_SORT_FIELDS);
        }
        Sort sort = "desc".equalsIgnoreCase(sortDir)
                ? Sort.by(resolvedSortBy).descending()
                : Sort.by(resolvedSortBy).ascending();
        Pageable pageable = PageRequest.of(page, size, sort);
        return studentRepository.findAll(pageable).map(studentMapper::toResponse);
    }

    public StudentStatsResponse getStudentStats() {
        long totalStudents = studentRepository.count();
        Double rawAverage = totalStudents > 0 ? studentRepository.findAverageMarks() : 0.0;
        double averageMarks = rawAverage != null ? Math.round(rawAverage * 10.0) / 10.0 : 0.0;

        Map<String, Long> departmentCounts = new LinkedHashMap<>();
        for (Object[] row : studentRepository.countStudentsByDepartment()) {
            String department = (String) row[0];
            Long count = ((Number) row[1]).longValue();
            departmentCounts.put(department, count);
        }
        return new StudentStatsResponse(totalStudents, averageMarks, departmentCounts);
    }

    public StudentResponse getStudentById(Long id) {
        Student student = studentRepository.findById(id)
                .orElseThrow(() -> new StudentNotFoundException(id));
        return studentMapper.toResponse(student);
    }

    public StudentResponse updateStudent(Long id, StudentRequest request) {
        Student existing = studentRepository.findById(id)
                .orElseThrow(() -> new StudentNotFoundException(id));

        String normalizedEmail = request.getEmail().trim().toLowerCase();
        if (!existing.getEmail().equalsIgnoreCase(normalizedEmail)
                && studentRepository.existsByEmail(normalizedEmail)) {
            throw new DuplicateStudentException("A student with email '" + normalizedEmail + "' already exists.");
        }

        studentMapper.updateEntity(existing, request);
        Student updated = studentRepository.save(existing);
        return studentMapper.toResponse(updated);
    }

    public void deleteStudent(Long id) {
        if (!studentRepository.existsById(id)) {
            throw new StudentNotFoundException(id);
        }
        studentRepository.deleteById(id);
    }

    public List<StudentResponse> searchStudents(String name) {
        String normalizedName = name == null ? "" : name.trim();
        return studentRepository.findByStudentNameContainingIgnoreCase(normalizedName)
                .stream()
                .map(studentMapper::toResponse)
                .toList();
    }

    public List<StudentResponse> getStudentsByDepartment(String department) {
        String normalizedDept = department == null ? "" : department.trim();
        return studentRepository.findByDepartment(normalizedDept)
                .stream()
                .map(studentMapper::toResponse)
                .toList();
    }

    public List<StudentResponse> getStudentsByMarks(Integer marks) {
        return studentRepository.findByMarksGreaterThan(marks)
                .stream()
                .map(studentMapper::toResponse)
                .toList();
    }
}
