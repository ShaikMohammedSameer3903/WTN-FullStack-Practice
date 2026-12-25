package com.wipro.day04.service;

import com.wipro.day04.dto.StudentRequest;
import com.wipro.day04.entity.Student;
import com.wipro.day04.exception.DuplicateStudentException;
import com.wipro.day04.exception.InvalidMarksException;
import com.wipro.day04.exception.StudentNotFoundException;
import com.wipro.day04.repository.StudentRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class StudentService {

    private final StudentRepository studentRepository;

    public StudentService(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    public Student createStudent(StudentRequest request) {
        String normalizedEmail = request.getEmail().trim().toLowerCase();
        if (studentRepository.existsByEmailIgnoreCase(normalizedEmail)) {
            throw new DuplicateStudentException("A student with email '" + normalizedEmail + "' already exists.");
        }
        validateMarksRange(request.getMarks());

        Student student = new Student(
                null,
                request.getStudentName().trim(),
                request.getDepartment().trim(),
                normalizedEmail,
                request.getMarks()
        );
        return studentRepository.save(student);
    }

    public Student getStudentById(Long id) {
        return studentRepository.findById(id)
                .orElseThrow(() -> new StudentNotFoundException(id));
    }

    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    public Student updateMarks(Long id, Integer newMarks) {
        validateMarksRange(newMarks);
        Student student = getStudentById(id);
        student.setMarks(newMarks);
        return studentRepository.save(student);
    }

    public void deleteStudent(Long id) {
        if (!studentRepository.existsById(id)) {
            throw new StudentNotFoundException(id);
        }
        studentRepository.deleteById(id);
    }

    private void validateMarksRange(Integer marks) {
        if (marks == null || marks < 0 || marks > 100) {
            throw new InvalidMarksException("Marks must be between 0 and 100. Received: " + marks);
        }
    }
}
