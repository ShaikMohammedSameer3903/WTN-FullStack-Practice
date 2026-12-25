package com.wipro.day13.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record StudentRequest(
        @NotBlank(message = "Roll number is required")
        @Size(max = 30)
        String rollNumber,

        @NotBlank(message = "Student name is required")
        @Size(max = 100)
        String studentName,

        @NotBlank(message = "Department is required")
        @Size(max = 50)
        String department,

        @NotBlank(message = "Email is required")
        @Email(message = "Email must be valid")
        String email,

        @NotNull(message = "Marks are required")
        @Min(value = 0, message = "Marks must be >= 0")
        @Max(value = 100, message = "Marks must be <= 100")
        Integer marks
) {
}
