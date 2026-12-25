package com.wipro.day13.dto;

public record DepartmentSummary(
        String department,
        long studentCount,
        double averageMarks
) {
}
