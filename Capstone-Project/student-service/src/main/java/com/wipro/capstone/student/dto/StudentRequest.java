package com.wipro.capstone.student.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.*;

public record StudentRequest(
        @Schema(example = "WTN2026CSE001")
        @NotBlank(message = "Roll number is required")
        @Pattern(regexp = "^[A-Z0-9-]{4,30}$", message = "Roll number must contain 4-30 uppercase letters, digits, or hyphens")
        String rollNumber,

        @Schema(example = "Aarav Verma")
        @NotBlank(message = "Student name is required")
        @Size(min = 2, max = 100, message = "Student name must be between 2 and 100 characters")
        String studentName,

        @Schema(example = "CSE")
        @NotBlank(message = "Department is required")
        @Size(max = 50, message = "Department must not exceed 50 characters")
        String department,

        @Schema(example = "aarav.verma@wipro.edu")
        @NotBlank(message = "Email is required")
        @Email(message = "Valid email address is required")
        String email,

        @Schema(example = "88")
        @NotNull(message = "Marks are required")
        @Min(value = 0, message = "Marks must be at least 0")
        @Max(value = 100, message = "Marks cannot exceed 100")
        Integer marks,

        @Schema(example = "9876543210")
        @Pattern(regexp = "^$|^[0-9]{10,15}$", message = "Phone must be 10-15 digits")
        String phone
) {
}
