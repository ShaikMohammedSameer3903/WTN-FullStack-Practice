package com.wipro.courseservice;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;

public final class CourseDto {
    private CourseDto() {}

    public record Request(
            @NotBlank(message = "Course code is required") String code,
            @NotBlank(message = "Course title is required") String title,
            @Min(1) @Max(6) int credits,
            @NotBlank(message = "Department is required") String department
    ) {}

    public record Response(Long id, String code, String title, int credits, String department) {
        public static Response from(Course c) {
            return new Response(c.getId(), c.getCode(), c.getTitle(), c.getCredits(), c.getDepartment());
        }
    }
}
