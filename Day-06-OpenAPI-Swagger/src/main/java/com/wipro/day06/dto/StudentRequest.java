package com.wipro.day06.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.*;

@Schema(name = "StudentRequest", description = "Payload required to create or update a student record")
public class StudentRequest {

    @Schema(description = "Full name of the student", example = "Aarav Sharma", requiredMode = Schema.RequiredMode.REQUIRED, maxLength = 100)
    @NotBlank(message = "Student name is required")
    @Size(max = 100)
    private String studentName;

    @Schema(description = "Academic department code", example = "CSE", requiredMode = Schema.RequiredMode.REQUIRED, maxLength = 50)
    @NotBlank(message = "Department is required")
    @Size(max = 50)
    private String department;

    @Schema(description = "Unique university email address", example = "aarav.sharma@wipro.edu", requiredMode = Schema.RequiredMode.REQUIRED, format = "email")
    @NotBlank(message = "Email is required")
    @Email(message = "Email must be valid")
    private String email;

    @Schema(description = "Aggregate marks out of 100", example = "92", requiredMode = Schema.RequiredMode.REQUIRED, minimum = "0", maximum = "100")
    @NotNull(message = "Marks are required")
    @Min(0)
    @Max(100)
    private Integer marks;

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
}
