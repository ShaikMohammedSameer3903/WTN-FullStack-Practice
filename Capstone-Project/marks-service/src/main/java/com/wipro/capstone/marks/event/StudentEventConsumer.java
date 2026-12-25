package com.wipro.capstone.marks.event;

import com.wipro.capstone.marks.service.NotificationHandlerService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Component;

@Component
public class StudentEventConsumer {

    private static final Logger log = LoggerFactory.getLogger(StudentEventConsumer.class);

    private final NotificationHandlerService notificationHandlerService;

    public StudentEventConsumer(NotificationHandlerService notificationHandlerService) {
        this.notificationHandlerService = notificationHandlerService;
    }

    @KafkaListener(
            topics = "${app.kafka.student-events-topic:student-events}",
            groupId = "${spring.kafka.consumer.group-id:marks-service-group}"
    )
    public void onStudentRegistered(StudentRegistrationEvent event) {
        log.info("Consumed StudentRegistrationEvent eventId={} studentId={} name={}",
                event.eventId(), event.studentId(), event.studentName());
        notificationHandlerService.handleStudentRegistered(event);
    }
}
