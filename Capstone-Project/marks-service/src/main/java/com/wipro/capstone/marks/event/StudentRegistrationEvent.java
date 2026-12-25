package com.wipro.capstone.marks.event;

import java.time.Instant;

public record StudentRegistrationEvent(
        String eventId,
        String eventType,
        Long studentId,
        String rollNumber,
        String studentName,
        String department,
        String email,
        Integer marks,
        Instant occurredAt
) {
}
