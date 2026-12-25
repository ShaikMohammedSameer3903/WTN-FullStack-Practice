package com.wipro.capstone.student.dto;

public record LoginResponse(
        String token,
        String tokenType,
        String username,
        String fullName,
        String role,
        Long linkedStudentId,
        long expiresInMs
) {
}
