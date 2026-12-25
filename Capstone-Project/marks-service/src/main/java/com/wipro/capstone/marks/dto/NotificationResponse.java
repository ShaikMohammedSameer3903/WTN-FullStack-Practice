package com.wipro.capstone.marks.dto;

import com.wipro.capstone.marks.entity.NotificationLog;
import java.time.LocalDateTime;

public record NotificationResponse(
        Long notificationId,
        String eventId,
        String eventType,
        Long studentId,
        String studentName,
        String department,
        String email,
        String message,
        LocalDateTime receivedAt
) {
    public static NotificationResponse from(NotificationLog n) {
        return new NotificationResponse(
                n.getNotificationId(),
                n.getEventId(),
                n.getEventType(),
                n.getStudentId(),
                n.getStudentName(),
                n.getDepartment(),
                n.getEmail(),
                n.getMessage(),
                n.getReceivedAt()
        );
    }
}
