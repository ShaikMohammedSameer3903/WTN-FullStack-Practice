package com.wipro.day11.dto;

public record CourseDto(
        Long id,
        String code,
        String title,
        Integer credits
) {
}
