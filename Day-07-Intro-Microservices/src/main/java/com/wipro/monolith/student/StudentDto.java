package com.wipro.monolith.student;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

/**
 * DTOs for the Student module.
 */
public final class StudentDto {

    private StudentDto() {
    }

    public record Request(
            @NotBlank(message = "Student name is required")
            String name,

            @NotBlank(message = "Email is required")
            @Email(message = "Email must be valid")
            String email,

            @NotNull(message = "Department ID is required")
            Long departmentId
    ) {
    }

    public record Response(
            Long id,
            String name,
            String email,
            Long departmentId,
            String departmentCode,
            String departmentName
    ) {
        public static Response from(Student student) {
            return new Response(
                    student.getId(),
                    student.getName(),
                    student.getEmail(),
                    student.getDepartment().getId(),
                    student.getDepartment().getCode(),
                    student.getDepartment().getName()
            );
        }
    }
}
