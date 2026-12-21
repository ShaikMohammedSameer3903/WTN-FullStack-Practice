package com.wipro.studentmanagement.mapper;

import com.wipro.studentmanagement.dto.StudentRequest;
import com.wipro.studentmanagement.dto.StudentResponse;
import com.wipro.studentmanagement.entity.Student;
import org.springframework.stereotype.Component;

@Component
public class StudentMapper {

    public Student toEntity(StudentRequest request) {
        Student student = new Student();
        student.setStudentName(request.getStudentName().trim());
        student.setDepartment(request.getDepartment().trim());
        student.setEmail(request.getEmail().trim().toLowerCase());
        student.setMarks(request.getMarks());
        return student;
    }

    public StudentResponse toResponse(Student student) {
        return new StudentResponse(
                student.getStudentId(),
                student.getStudentName(),
                student.getDepartment(),
                student.getEmail(),
                student.getMarks()
        );
    }

    public void updateEntity(Student student, StudentRequest request) {
        student.setStudentName(request.getStudentName().trim());
        student.setDepartment(request.getDepartment().trim());
        student.setEmail(request.getEmail().trim().toLowerCase());
        student.setMarks(request.getMarks());
    }
}
