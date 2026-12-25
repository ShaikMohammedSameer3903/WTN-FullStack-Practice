package com.wipro.studentservice;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

public final class StudentDto {
    private StudentDto() {}

    public record Request(
            @NotBlank(message = "Student name is required") String name,
            @NotBlank(message = "Email is required") @Email(message = "Valid email is required") String email,
            @NotBlank(message = "Department is required") String department
    ) {}

    public record Response(Long id, String name, String email, String department) {
        public static Response from(Student s) {
            return new Response(s.getId(), s.getName(), s.getEmail(), s.getDepartment());
        }
    }
}
