package com.wipro.capstone.student.event;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Component;

@Component
public class StudentEventProducer {

    private static final Logger log = LoggerFactory.getLogger(StudentEventProducer.class);

    private final KafkaTemplate<String, StudentRegistrationEvent> kafkaTemplate;
    private final String topicName;

    public StudentEventProducer(
            KafkaTemplate<String, StudentRegistrationEvent> kafkaTemplate,
            @Value("${app.kafka.student-events-topic:student-events}") String topicName) {
        this.kafkaTemplate = kafkaTemplate;
        this.topicName = topicName;
    }

    public void publishStudentRegistered(StudentRegistrationEvent event) {
        try {
            kafkaTemplate.send(topicName, String.valueOf(event.studentId()), event)
                    .whenComplete((result, ex) -> {
                        if (ex != null) {
                            log.warn("Failed to publish StudentRegistrationEvent to topic {}: {}",
                                    topicName, ex.getMessage());
                        } else {
                            log.info("Published StudentRegistrationEvent for studentId={} to topic={}",
                                    event.studentId(), topicName);
                        }
                    });
        } catch (Exception ex) {
            // Keep REST registration resilient if Kafka broker is offline in local dev
            log.warn("Kafka broker unavailable; skipped event publish for studentId={}: {}",
                    event.studentId(), ex.getMessage());
        }
    }
}
