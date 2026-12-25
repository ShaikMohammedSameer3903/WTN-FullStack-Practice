package com.wipro.capstone.student.dto;

import java.util.List;

public record CourseSummaryDto(
        Long courseId,
        String courseCode,
        String courseName,
        String department,
        Integer credits,
        String instructorName
) {
}
