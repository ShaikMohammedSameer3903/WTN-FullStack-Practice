package com.wipro.studentmanagement.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.DecimalMax;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.util.List;

@Schema(description = "Request payload for creating or updating a student")
public class StudentRequest {

    @Schema(description = "Full name of the student", example = "Aarav Sharma")
    @NotBlank(message = "Student name is required")
    @Size(max = 100, message = "Student name cannot exceed 100 characters")
    private String studentName;

    @Schema(description = "Department code or name", example = "CSE")
    @NotBlank(message = "Department is required")
    @Size(max = 50, message = "Department cannot exceed 50 characters")
    private String department;

    @Schema(description = "Unique email address of the student", example = "aarav.sharma@wipro.edu")
    @NotBlank(message = "Email is required")
    @Email(message = "Please provide a valid email address")
    @Size(max = 150, message = "Email cannot exceed 150 characters")
    private String email;

    @Schema(description = "Marks obtained (0 to 100)", example = "88")
    @NotNull(message = "Marks are required")
    @Min(value = 0, message = "Marks must be at least 0")
    @Max(value = 100, message = "Marks cannot exceed 100")
    private Integer marks;

    @Schema(description = "Marks for up to 8 semesters (0 to 100)", example = "[85, 88, 90, 87, 91, 89, 92, 94]")
    @Size(max = 8, message = "At most 8 semesters are supported")
    private List<@NotNull(message = "Semester marks cannot be null") @Min(value = 0, message = "Semester marks must be at least 0") @Max(value = 100, message = "Semester marks cannot exceed 100") Integer> semesterMarks;

    @Schema(description = "SGPA for up to 8 semesters (0.0 to 10.0)", example = "[8.5, 8.8, 9.0, 8.7, 9.1, 8.9, 9.2, 9.4]")
    @Size(max = 8, message = "At most 8 semesters are supported")
    private List<@NotNull(message = "Semester SGPA cannot be null") @DecimalMin(value = "0.0", message = "Semester SGPA must be at least 0.0") @DecimalMax(value = "10.0", message = "Semester SGPA cannot exceed 10.0") Double> semesterSgpas;

    @Schema(description = "Optional overall CGPA (0.0 to 10.0); auto-computed when omitted", example = "8.95")
    @DecimalMin(value = "0.0", message = "Total CGPA must be at least 0.0")
    @DecimalMax(value = "10.0", message = "Total CGPA cannot exceed 10.0")
    private Double totalCgpa;

    public StudentRequest() {
    }

    public StudentRequest(String studentName, String department, String email, Integer marks) {
        this.studentName = studentName;
        this.department = department;
        this.email = email;
        this.marks = marks;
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
        this.semesterMarks = semesterMarks;
    }

    public List<Double> getSemesterSgpas() {
        return semesterSgpas;
    }

    public void setSemesterSgpas(List<Double> semesterSgpas) {
        this.semesterSgpas = semesterSgpas;
    }

    public Double getTotalCgpa() {
        return totalCgpa;
    }

    public void setTotalCgpa(Double totalCgpa) {
        this.totalCgpa = totalCgpa;
    }
}
