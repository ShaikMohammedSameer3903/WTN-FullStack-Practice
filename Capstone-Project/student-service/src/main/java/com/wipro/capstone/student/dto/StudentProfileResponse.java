package com.wipro.capstone.student.dto;

import java.util.List;

public record StudentProfileResponse(
        StudentResponse student,
        List<CourseSummaryDto> departmentCourses,
        boolean courseServiceFallback,
        String notice
) {
}
