package com.wipro.day11.dto;

import java.util.List;

public record StudentCourseResponse(
        StudentDto student,
        List<CourseDto> courses,
        boolean fallbackActive,
        String circuitState,
        String message
) {
}
