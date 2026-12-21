package com.wipro.studentmanagement.dto;

import io.swagger.v3.oas.annotations.media.Schema;

import java.util.ArrayList;
import java.util.List;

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

    @Schema(description = "Marks across up to 8 semesters", example = "[85, 88, 90, 87, 91, 89, 92, 94]")
    private List<Integer> semesterMarks = new ArrayList<>();

    @Schema(description = "SGPA across up to 8 semesters", example = "[8.5, 8.8, 9.0, 8.7, 9.1, 8.9, 9.2, 9.4]")
    private List<Double> semesterSgpas = new ArrayList<>();

    @Schema(description = "Total CGPA across semesters (0.0-10.0)", example = "8.95")
    private Double totalCgpa;

    public StudentResponse() {
    }

    public StudentResponse(Long studentId, String studentName, String department, String email, Integer marks) {
        this.studentId = studentId;
        this.studentName = studentName;
        this.department = department;
        this.email = email;
        this.marks = marks;
        this.totalCgpa = marks != null ? Math.round((marks / 10.0) * 100.0) / 100.0 : null;
    }

    public StudentResponse(
            Long studentId,
            String studentName,
            String department,
            String email,
            Integer marks,
            List<Integer> semesterMarks,
            List<Double> semesterSgpas,
            Double totalCgpa) {
        this.studentId = studentId;
        this.studentName = studentName;
        this.department = department;
        this.email = email;
        this.marks = marks;
        this.semesterMarks = semesterMarks != null ? new ArrayList<>(semesterMarks) : new ArrayList<>();
        this.semesterSgpas = semesterSgpas != null ? new ArrayList<>(semesterSgpas) : new ArrayList<>();
        this.totalCgpa = totalCgpa;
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

    public List<Integer> getSemesterMarks() {
        return semesterMarks;
    }

    public void setSemesterMarks(List<Integer> semesterMarks) {
        this.semesterMarks = semesterMarks != null ? new ArrayList<>(semesterMarks) : new ArrayList<>();
    }

    public List<Double> getSemesterSgpas() {
        return semesterSgpas;
    }

    public void setSemesterSgpas(List<Double> semesterSgpas) {
        this.semesterSgpas = semesterSgpas != null ? new ArrayList<>(semesterSgpas) : new ArrayList<>();
    }

    public Double getTotalCgpa() {
        return totalCgpa;
    }

    public void setTotalCgpa(Double totalCgpa) {
        this.totalCgpa = totalCgpa;
    }
}
