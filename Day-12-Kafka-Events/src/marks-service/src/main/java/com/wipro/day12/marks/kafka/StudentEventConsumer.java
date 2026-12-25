package com.wipro.day12.marks.kafka;

import com.wipro.day12.marks.entity.MarksAccount;
import com.wipro.day12.marks.event.StudentRegistrationEvent;
import com.wipro.day12.marks.repository.MarksAccountRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;

@Component
public class StudentEventConsumer {

    private static final Logger log = LoggerFactory.getLogger(StudentEventConsumer.class);

    private final MarksAccountRepository marksAccountRepository;

    public StudentEventConsumer(MarksAccountRepository marksAccountRepository) {
        this.marksAccountRepository = marksAccountRepository;
    }

    @KafkaListener(
            topics = "${app.kafka.topic:student-events}",
            groupId = "${spring.kafka.consumer.group-id:marks-service-group}"
    )
    @Transactional
    public void handleStudentRegistration(StudentRegistrationEvent event) {
        if (event == null || event.studentId() == null) {
            log.warn("Ignoring malformed StudentRegistrationEvent: {}", event);
            return;
        }
        if (marksAccountRepository.existsByStudentId(event.studentId())) {
            log.info("Marks account already initialized for studentId={}, skipping duplicate eventId={}",
                    event.studentId(), event.eventId());
            return;
        }

        MarksAccount account = new MarksAccount(
                event.studentId(),
                event.rollNumber(),
                event.studentName(),
                event.department(),
                0,
                "INITIALIZED",
                event.eventId(),
                Instant.now()
        );
        marksAccountRepository.save(account);
        log.info("Initialized marks account for studentId={} rollNumber={} from eventId={}",
                event.studentId(), event.rollNumber(), event.eventId());
    }
}
