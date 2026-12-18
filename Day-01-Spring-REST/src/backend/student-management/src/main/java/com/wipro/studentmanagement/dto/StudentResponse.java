package com.wipro.studentmanagement.dto;

import io.swagger.v3.oas.annotations.media.Schema;

@Schema(description = "Response payload representing a student record")
public class StudentResponse {

    @Schema(description = "Unique student ID", example = "1")
    private Long studentId;

    @Schema(description = "Full name of the student", example = "Aarav Sharma")
    private String studentName;

    @Schema(description = "Department", example = "CSE")
    private String department;

    @Schema(description = "Email address", example = "aarav.sharma@wipro.edu")
    private String email;

    @Schema(description = "Marks obtained (0-100)", example = "88")
    private Integer marks;

    public StudentResponse() {
    }

    public StudentResponse(Long studentId, String studentName, String department, String email, Integer marks) {
        this.studentId = studentId;
        this.studentName = studentName;
        this.department = department;
        this.email = email;
        this.marks = marks;
    }

    public Long getStudentId() {
        return studentId;
    }

    public void setStudentId(Long studentId) {
        this.studentId = studentId;
    }

    public String getStudentName() {
        return studentName;
    }

    public void setStudentName(String studentName) {
        this.studentName = studentName;
    }

    public String getDepartment() {
        return department;
    }

    public void setDepartment(String department) {
        this.department = department;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public Integer getMarks() {
        return marks;
    }

    public void setMarks(Integer marks) {
        this.marks = marks;
    }
}
