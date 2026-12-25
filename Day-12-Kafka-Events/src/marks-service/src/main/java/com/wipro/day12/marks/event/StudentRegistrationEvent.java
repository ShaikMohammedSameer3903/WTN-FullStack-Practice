package com.wipro.day12.marks.event;

import java.time.Instant;

public record StudentRegistrationEvent(
        String eventId,
        Long studentId,
        String rollNumber,
        String studentName,
        String department,
        String email,
        Instant registeredAt
) {
}
