package com.wipro.day03.dto;

import java.util.List;

public record StudentSummaryDto(
        Long studentId,
        String studentName,
        String department,
        String email,
        Integer marks,
        String city,
        List<String> enrolledCourseCodes
) {
}
