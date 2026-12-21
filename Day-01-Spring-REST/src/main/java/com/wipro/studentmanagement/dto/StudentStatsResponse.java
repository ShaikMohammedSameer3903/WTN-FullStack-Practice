package com.wipro.studentmanagement.dto;

import io.swagger.v3.oas.annotations.media.Schema;

import java.util.Map;

@Schema(description = "Aggregated student statistics for the dashboard")
public class StudentStatsResponse {

    @Schema(description = "Total number of students", example = "42")
    private long totalStudents;

    @Schema(description = "Average marks across all students", example = "84.5")
    private double averageMarks;

    @Schema(description = "Number of students grouped by department")
    private Map<String, Long> departmentCounts;

    public StudentStatsResponse() {
    }

    public StudentStatsResponse(long totalStudents, double averageMarks, Map<String, Long> departmentCounts) {
        this.totalStudents = totalStudents;
        this.averageMarks = averageMarks;
        this.departmentCounts = departmentCounts;
    }

    public long getTotalStudents() {
        return totalStudents;
    }

    public void setTotalStudents(long totalStudents) {
        this.totalStudents = totalStudents;
    }

    public double getAverageMarks() {
        return averageMarks;
    }

    public void setAverageMarks(double averageMarks) {
        this.averageMarks = averageMarks;
    }

    public Map<String, Long> getDepartmentCounts() {
        return departmentCounts;
    }

    public void setDepartmentCounts(Map<String, Long> departmentCounts) {
        this.departmentCounts = departmentCounts;
    }
}
