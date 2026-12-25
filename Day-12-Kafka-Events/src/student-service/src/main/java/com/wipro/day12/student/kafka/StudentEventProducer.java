package com.wipro.day12.student.kafka;

import com.wipro.day12.student.event.StudentRegistrationEvent;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.kafka.support.SendResult;
import org.springframework.stereotype.Component;

import java.util.concurrent.CompletableFuture;

@Component
public class StudentEventProducer {

    private static final Logger log = LoggerFactory.getLogger(StudentEventProducer.class);

    private final KafkaTemplate<String, StudentRegistrationEvent> kafkaTemplate;
    private final String topicName;

    public StudentEventProducer(
            KafkaTemplate<String, StudentRegistrationEvent> kafkaTemplate,
            @Value("${app.kafka.topic:student-events}") String topicName) {
        this.kafkaTemplate = kafkaTemplate;
        this.topicName = topicName;
    }

    public CompletableFuture<SendResult<String, StudentRegistrationEvent>> publishRegistrationEvent(
            StudentRegistrationEvent event) {
        log.info("Publishing StudentRegistrationEvent eventId={} rollNumber={} to topic={}",
                event.eventId(), event.rollNumber(), topicName);
        return kafkaTemplate.send(topicName, event.rollNumber(), event);
    }
}
