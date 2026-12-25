package com.wipro.capstone.student.dto;

import java.util.List;
import java.util.Map;

public record StudentStatsResponse(
        long totalStudents,
        double averageMarks,
        long passedStudents,
        Map<String, Long> departmentCounts
) {
}
