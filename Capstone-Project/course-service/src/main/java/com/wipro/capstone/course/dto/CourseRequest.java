package com.wipro.capstone.course.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.*;

public record CourseRequest(
        @Schema(example = "CS301")
        @NotBlank(message = "Course code is required")
        @Pattern(regexp = "^[A-Z]{2,5}[0-9]{3}$", message = "Course code must look like CS301 or IT204")
        String courseCode,

        @Schema(example = "Microservices Architecture")
        @NotBlank(message = "Course name is required")
        @Size(min = 3, max = 120, message = "Course name must be between 3 and 120 characters")
        String courseName,

        @Schema(example = "CSE")
        @NotBlank(message = "Department is required")
        @Size(max = 50, message = "Department must not exceed 50 characters")
        String department,

        @Schema(example = "4")
        @NotNull(message = "Credits are required")
        @Min(value = 1, message = "Credits must be at least 1")
        @Max(value = 6, message = "Credits cannot exceed 6")
        Integer credits,

        @Schema(example = "Dr. Ananya Sharma")
        @NotBlank(message = "Instructor name is required")
        @Size(min = 2, max = 100, message = "Instructor name must be between 2 and 100 characters")
        String instructorName,

        @Schema(example = "60")
        @NotNull(message = "Max capacity is required")
        @Min(value = 5, message = "Max capacity must be at least 5")
        @Max(value = 500, message = "Max capacity cannot exceed 500")
        Integer maxCapacity,

        @Schema(example = "Spring Cloud, Service Discovery, Resilience4J, and Kafka event-driven systems")
        @Size(max = 500, message = "Description cannot exceed 500 characters")
        String description
) {
}
