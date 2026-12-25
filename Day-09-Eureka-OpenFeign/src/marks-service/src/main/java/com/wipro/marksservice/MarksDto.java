package com.wipro.marksservice;

import com.wipro.marksservice.client.CourseSummary;
import com.wipro.marksservice.client.StudentSummary;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public final class MarksDto {
    private MarksDto() {}

    public record Request(
            @NotNull(message = "Student ID is required") Long studentId,
            @NotNull(message = "Course ID is required") Long courseId,
            @Min(0) @Max(100) int score,
            @NotBlank(message = "Semester is required") String semester
    ) {}

    public record EnrichedResponse(
            Long id,
            Long studentId,
            String studentName,
            String department,
            Long courseId,
            String courseCode,
            String courseTitle,
            int score,
            String grade,
            String semester
    ) {
        public static EnrichedResponse of(Marks m, StudentSummary student, CourseSummary course) {
            return new EnrichedResponse(
                    m.getId(),
                    m.getStudentId(),
                    student.name(),
                    student.department(),
                    m.getCourseId(),
                    course.code(),
                    course.title(),
                    m.getScore(),
                    m.computeGrade(),
                    m.getSemester()
            );
        }
    }
}
