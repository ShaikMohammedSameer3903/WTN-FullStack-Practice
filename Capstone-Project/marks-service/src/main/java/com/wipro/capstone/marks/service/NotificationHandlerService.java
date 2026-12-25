package com.wipro.capstone.marks.service;

import com.wipro.capstone.marks.dto.NotificationResponse;
import com.wipro.capstone.marks.entity.NotificationLog;
import com.wipro.capstone.marks.event.StudentRegistrationEvent;
import com.wipro.capstone.marks.repository.NotificationLogRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/**
 * Handles student registration notifications consumed from Kafka and persists an audit log.
 */
@Service
public class NotificationHandlerService {

    private static final Logger log = LoggerFactory.getLogger(NotificationHandlerService.class);

    private final NotificationLogRepository notificationLogRepository;

    public NotificationHandlerService(NotificationLogRepository notificationLogRepository) {
        this.notificationLogRepository = notificationLogRepository;
    }

    @Transactional
    public NotificationResponse handleStudentRegistered(StudentRegistrationEvent event) {
        String message = String.format(
                "Onboarding notification for %s (Roll: %s, Dept: %s) - marks ledger initialized.",
                event.studentName(), event.rollNumber(), event.department());

        NotificationLog entry = new NotificationLog();
        entry.setEventId(event.eventId());
        entry.setEventType(event.eventType());
        entry.setStudentId(event.studentId());
        entry.setStudentName(event.studentName());
        entry.setDepartment(event.department());
        entry.setEmail(event.email());
        entry.setMessage(message);

        NotificationLog saved = notificationLogRepository.save(entry);
        log.info("Notification persisted: [id={}] {}", saved.getNotificationId(), message);
        return NotificationResponse.from(saved);
    }

    @Transactional(readOnly = true)
    public List<NotificationResponse> getRecentNotifications() {
        return notificationLogRepository.findAllByOrderByReceivedAtDesc()
                .stream()
                .map(NotificationResponse::from)
                .toList();
    }
}
