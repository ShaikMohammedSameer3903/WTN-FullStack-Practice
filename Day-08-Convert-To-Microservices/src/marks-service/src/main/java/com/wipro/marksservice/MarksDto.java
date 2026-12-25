package com.wipro.marksservice;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

/**
 * Request and response DTOs for Marks Service.
 */
public final class MarksDto {

    private MarksDto() {
    }

    public record Request(
            @NotNull(message = "Student ID is required")
            Long studentId,

            @NotNull(message = "Course ID is required")
            Long courseId,

            @Min(value = 0, message = "Score must be at least 0")
            @Max(value = 100, message = "Score cannot exceed 100")
            int score,

            @NotBlank(message = "Semester is required")
            String semester
    ) {
    }

    public record Response(Long id, Long studentId, Long courseId, int score, String grade, String semester) {
        public static Response from(Marks marks) {
            return new Response(
                    marks.getId(),
                    marks.getStudentId(),
                    marks.getCourseId(),
                    marks.getScore(),
                    marks.computeGrade(),
                    marks.getSemester()
            );
        }
    }
}
