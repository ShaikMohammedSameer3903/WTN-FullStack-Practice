package com.wipro.day13.dto;

import com.wipro.day13.entity.Student;

public record StudentResponse(
        Long id,
        String rollNumber,
        String studentName,
        String department,
        String email,
        Integer marks
) {
    public static StudentResponse fromEntity(Student student) {
        return new StudentResponse(
                student.getId(),
                student.getRollNumber(),
                student.getStudentName(),
                student.getDepartment(),
                student.getEmail(),
                student.getMarks()
        );
    }
}
