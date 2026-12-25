package com.wipro.capstone.marks;

import com.wipro.capstone.marks.event.StudentEventConsumer;
import com.wipro.capstone.marks.event.StudentRegistrationEvent;
import com.wipro.capstone.marks.repository.NotificationLogRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;

import java.time.Instant;
import java.util.UUID;

import static org.assertj.core.api.Assertions.assertThat;

@SpringBootTest
@ActiveProfiles("test")
class StudentEventConsumerTest {

    @Autowired
    private StudentEventConsumer studentEventConsumer;

    @Autowired
    private NotificationLogRepository notificationLogRepository;

    @BeforeEach
    void clean() {
        notificationLogRepository.deleteAll();
    }

    @Test
    void consumesStudentRegistrationEventAndPersistsNotification() {
        StudentRegistrationEvent event = new StudentRegistrationEvent(
                UUID.randomUUID().toString(),
                "STUDENT_REGISTERED",
                10L,
                "WTN2026CSE010",
                "Meera Krishnan",
                "CSE",
                "meera@wipro.edu",
                94,
                Instant.now()
        );

        studentEventConsumer.onStudentRegistered(event);

        var logs = notificationLogRepository.findAllByOrderByReceivedAtDesc();
        assertThat(logs).hasSize(1);
        assertThat(logs.get(0).getStudentName()).isEqualTo("Meera Krishnan");
        assertThat(logs.get(0).getMessage()).contains("WTN2026CSE010");
    }
}
