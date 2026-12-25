package com.wipro.capstone.marks.dto;

public record StudentMarksSummaryResponse(
        Long studentId,
        int totalSubjects,
        int totalMarksObtained,
        int totalMaxMarks,
        double percentage,
        String overallGrade,
        String status
) {
}
