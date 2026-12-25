package com.wipro.day13.service;

import com.wipro.day13.dto.DepartmentSummary;
import com.wipro.day13.dto.StudentRequest;
import com.wipro.day13.dto.StudentResponse;
import com.wipro.day13.entity.Student;
import com.wipro.day13.exception.DuplicateStudentException;
import com.wipro.day13.exception.ResourceNotFoundException;
import com.wipro.day13.repository.StudentRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional(readOnly = true)
public class StudentService {

    private final StudentRepository studentRepository;

    public StudentService(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    @Transactional
    public StudentResponse createStudent(StudentRequest request) {
        if (studentRepository.existsByRollNumber(request.rollNumber())) {
            throw new DuplicateStudentException("Roll number already exists: " + request.rollNumber());
        }
        if (studentRepository.existsByEmail(request.email())) {
            throw new DuplicateStudentException("Email already exists: " + request.email());
        }
        Student student = new Student(
                request.rollNumber().trim(),
                request.studentName().trim(),
                request.department().trim(),
                request.email().trim().toLowerCase(),
                request.marks()
        );
        return StudentResponse.fromEntity(studentRepository.save(student));
    }

    public List<StudentResponse> getAllStudents() {
        return studentRepository.findAll()
                .stream()
                .map(StudentResponse::fromEntity)
                .toList();
    }

    public StudentResponse getStudentById(Long id) {
        return StudentResponse.fromEntity(findStudentOrThrow(id));
    }

    @Transactional
    public StudentResponse updateStudent(Long id, StudentRequest request) {
        Student existing = findStudentOrThrow(id);

        if (!existing.getRollNumber().equals(request.rollNumber())
                && studentRepository.existsByRollNumber(request.rollNumber())) {
            throw new DuplicateStudentException("Roll number already exists: " + request.rollNumber());
        }
        if (!existing.getEmail().equalsIgnoreCase(request.email())
                && studentRepository.existsByEmail(request.email().trim().toLowerCase())) {
            throw new DuplicateStudentException("Email already exists: " + request.email());
        }

        existing.setRollNumber(request.rollNumber().trim());
        existing.setStudentName(request.studentName().trim());
        existing.setDepartment(request.department().trim());
        existing.setEmail(request.email().trim().toLowerCase());
        existing.setMarks(request.marks());

        return StudentResponse.fromEntity(studentRepository.save(existing));
    }

    @Transactional
    public void deleteStudent(Long id) {
        Student existing = findStudentOrThrow(id);
        studentRepository.delete(existing);
    }

    public List<StudentResponse> getStudentsByDepartment(String department) {
        return studentRepository.findByDepartmentIgnoreCaseOrderByMarksDesc(department)
                .stream()
                .map(StudentResponse::fromEntity)
                .toList();
    }

    public List<StudentResponse> getTopPerformers(int minMarks) {
        return studentRepository.findByMarksGreaterThanEqualOrderByMarksDesc(minMarks)
                .stream()
                .map(StudentResponse::fromEntity)
                .toList();
    }

    public List<DepartmentSummary> getDepartmentSummaries() {
        return studentRepository.fetchDepartmentSummaryNative()
                .stream()
                .map(row -> new DepartmentSummary(
                        (String) row[0],
                        ((Number) row[1]).longValue(),
                        ((Number) row[2]).doubleValue()
                ))
                .toList();
    }

    private Student findStudentOrThrow(Long id) {
        return studentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found with id: " + id));
    }
}
