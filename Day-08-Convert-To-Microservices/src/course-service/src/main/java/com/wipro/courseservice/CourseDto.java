package com.wipro.courseservice;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;

/**
 * Request and response DTOs for Course Service.
 */
public final class CourseDto {

    private CourseDto() {
    }

    public record Request(
            @NotBlank(message = "Course code is required")
            String code,

            @NotBlank(message = "Course title is required")
            String title,

            @Min(value = 1, message = "Credits must be at least 1")
            @Max(value = 6, message = "Credits cannot exceed 6")
            int credits,

            @NotBlank(message = "Department is required")
            String department
    ) {
    }

    public record Response(Long id, String code, String title, int credits, String department) {
        public static Response from(Course course) {
            return new Response(
                    course.getId(),
                    course.getCode(),
                    course.getTitle(),
                    course.getCredits(),
                    course.getDepartment()
            );
        }
    }
}
