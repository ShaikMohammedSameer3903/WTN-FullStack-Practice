package com.wipro.monolith.course;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

/**
 * DTOs for the Course module.
 */
public final class CourseDto {

    private CourseDto() {
    }

    public record Request(
            @NotBlank(message = "Course code is required")
            String code,

            @NotBlank(message = "Course title is required")
            String title,

            @NotNull(message = "Credits are required")
            @Min(value = 1, message = "Credits must be at least 1")
            @Max(value = 6, message = "Credits must be at most 6")
            Integer credits,

            @NotNull(message = "Department ID is required")
            Long departmentId
    ) {
    }

    public record Response(
            Long id,
            String code,
            String title,
            Integer credits,
            Long departmentId,
            String departmentCode
    ) {
        public static Response from(Course course) {
            return new Response(
                    course.getId(),
                    course.getCode(),
                    course.getTitle(),
                    course.getCredits(),
                    course.getDepartment().getId(),
                    course.getDepartment().getCode()
            );
        }
    }
}
