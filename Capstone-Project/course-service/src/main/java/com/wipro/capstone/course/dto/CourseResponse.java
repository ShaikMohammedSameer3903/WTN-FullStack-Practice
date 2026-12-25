package com.wipro.capstone.course.dto;

import com.wipro.capstone.course.entity.Course;
import java.time.LocalDateTime;

public record CourseResponse(
        Long courseId,
        String courseCode,
        String courseName,
        String department,
        Integer credits,
        String instructorName,
        Integer maxCapacity,
        String description,
        LocalDateTime createdAt,
        LocalDateTime updatedAt
) {
    public static CourseResponse from(Course course) {
        return new CourseResponse(
                course.getCourseId(),
                course.getCourseCode(),
                course.getCourseName(),
                course.getDepartment(),
                course.getCredits(),
                course.getInstructorName(),
                course.getMaxCapacity(),
                course.getDescription(),
                course.getCreatedAt(),
                course.getUpdatedAt()
        );
    }
}
