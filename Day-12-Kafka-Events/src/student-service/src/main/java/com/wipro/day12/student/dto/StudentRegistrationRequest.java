package com.wipro.day12.student.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

public record StudentRegistrationRequest(
        @NotBlank String rollNumber,
        @NotBlank String studentName,
        @NotBlank String department,
        @NotBlank @Email String email
) {
}
