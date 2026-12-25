package com.wipro.capstone.student.event;

import java.time.Instant;

/**
 * Kafka event published to topic "student-events" upon student registration.
 */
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
