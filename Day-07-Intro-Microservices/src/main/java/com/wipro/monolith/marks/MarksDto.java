package com.wipro.monolith.marks;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

/**
 * DTOs for the Marks module.
 */
public final class MarksDto {

    private MarksDto() {
    }

    public record Request(
            @NotNull(message = "Student ID is required")
            Long studentId,

            @NotNull(message = "Course ID is required")
            Long courseId,

            @NotNull(message = "Score is required")
            @Min(value = 0, message = "Score must be >= 0")
            @Max(value = 100, message = "Score must be <= 100")
            Integer score,

            @NotBlank(message = "Semester is required")
            String semester
    ) {
    }

    public record Response(
            Long id,
            Long studentId,
            String studentName,
            Long courseId,
            String courseCode,
            String courseTitle,
            Integer score,
            String grade,
            String semester
    ) {
        public static Response from(Marks marks) {
            return new Response(
                    marks.getId(),
                    marks.getStudent().getId(),
                    marks.getStudent().getName(),
                    marks.getCourse().getId(),
                    marks.getCourse().getCode(),
                    marks.getCourse().getTitle(),
                    marks.getScore(),
                    computeGrade(marks.getScore()),
                    marks.getSemester()
            );
        }

        private static String computeGrade(int score) {
            if (score >= 90) return "A+";
            if (score >= 80) return "A";
            if (score >= 70) return "B";
            if (score >= 60) return "C";
            if (score >= 50) return "D";
            return "F";
        }
    }
}
