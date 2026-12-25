package com.wipro.capstone.marks.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.*;

public record MarkRequest(
        @Schema(example = "1")
        @NotNull(message = "Student ID is required")
        @Positive(message = "Student ID must be positive")
        Long studentId,

        @Schema(example = "Aarav Verma")
        @NotBlank(message = "Student name is required")
        @Size(max = 100)
        String studentName,

        @Schema(example = "1")
        @NotNull(message = "Course ID is required")
        @Positive(message = "Course ID must be positive")
        Long courseId,

        @Schema(example = "CS301")
        @NotBlank(message = "Course code is required")
        @Size(max = 20)
        String courseCode,

        @Schema(example = "FINAL")
        @NotBlank(message = "Exam type is required")
        @Pattern(regexp = "^(INTERNAL|MIDTERM|FINAL)$", message = "Exam type must be INTERNAL, MIDTERM, or FINAL")
        String examType,

        @Schema(example = "88")
        @NotNull(message = "Marks obtained is required")
        @Min(value = 0, message = "Marks cannot be negative")
        @Max(value = 100, message = "Marks cannot exceed 100")
        Integer marksObtained,

        @Schema(example = "100")
        @NotNull(message = "Max marks is required")
        @Min(value = 10, message = "Max marks must be at least 10")
        @Max(value = 100, message = "Max marks cannot exceed 100")
        Integer maxMarks,

        @Schema(example = "Consistent performance in Spring Cloud labs")
        @Size(max = 250)
        String remarks
) {
}
