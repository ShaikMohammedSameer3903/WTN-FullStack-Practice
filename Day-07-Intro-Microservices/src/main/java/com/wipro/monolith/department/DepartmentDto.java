package com.wipro.monolith.department;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

/**
 * DTOs for the Department module.
 */
public final class DepartmentDto {

    private DepartmentDto() {
    }

    public record Request(
            @NotBlank(message = "Department code is required")
            @Size(max = 20, message = "Code must be at most 20 characters")
            String code,

            @NotBlank(message = "Department name is required")
            String name,

            @NotBlank(message = "HOD name is required")
            String hodName
    ) {
    }

    public record Response(Long id, String code, String name, String hodName) {
        public static Response from(Department department) {
            return new Response(
                    department.getId(),
                    department.getCode(),
                    department.getName(),
                    department.getHodName()
            );
        }
    }
}
