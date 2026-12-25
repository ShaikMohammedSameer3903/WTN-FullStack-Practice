package com.wipro.capstone.student.dto;

import com.wipro.capstone.student.entity.Student;
import java.time.LocalDateTime;

public record StudentResponse(
        Long studentId,
        String rollNumber,
        String studentName,
        String department,
        String email,
        Integer marks,
        String phone,
        LocalDateTime createdAt,
        LocalDateTime updatedAt
) {
    public static StudentResponse from(Student s) {
        return new StudentResponse(
                s.getStudentId(),
                s.getRollNumber(),
                s.getStudentName(),
                s.getDepartment(),
                s.getEmail(),
                s.getMarks(),
                s.getPhone(),
                s.getCreatedAt(),
                s.getUpdatedAt()
        );
    }
}
