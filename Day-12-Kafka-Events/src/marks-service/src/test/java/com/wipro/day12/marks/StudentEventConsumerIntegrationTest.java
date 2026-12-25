package com.wipro.day12.marks;

import com.wipro.day12.marks.entity.MarksAccount;
import com.wipro.day12.marks.event.StudentRegistrationEvent;
import com.wipro.day12.marks.repository.MarksAccountRepository;
import org.apache.kafka.clients.producer.ProducerConfig;
import org.apache.kafka.common.serialization.StringSerializer;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.kafka.core.DefaultKafkaProducerFactory;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.kafka.support.serializer.JsonSerializer;
import org.springframework.kafka.test.EmbeddedKafkaBroker;
import org.springframework.kafka.test.context.EmbeddedKafka;
import org.springframework.kafka.test.utils.KafkaTestUtils;
import org.springframework.test.annotation.DirtiesContext;
import org.springframework.test.web.servlet.MockMvc;

import java.time.Duration;
import java.time.Instant;
import java.util.Map;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest(properties = {
        "spring.kafka.bootstrap-servers=${spring.embedded.kafka.brokers}"
})
@AutoConfigureMockMvc
@EmbeddedKafka(partitions = 1, topics = {"student-events"})
@DirtiesContext
class StudentEventConsumerIntegrationTest {

    @Autowired
    private EmbeddedKafkaBroker embeddedKafkaBroker;

    @Autowired
    private MarksAccountRepository marksAccountRepository;

    @Autowired
    private MockMvc mockMvc;

    @Test
    void consumerHandlesStudentRegistrationEvent_AndIsIdempotent() throws Exception {
        Map<String, Object> producerProps = KafkaTestUtils.producerProps(embeddedKafkaBroker);
        producerProps.put(ProducerConfig.KEY_SERIALIZER_CLASS_CONFIG, StringSerializer.class);
        producerProps.put(ProducerConfig.VALUE_SERIALIZER_CLASS_CONFIG, JsonSerializer.class);
        producerProps.put(JsonSerializer.ADD_TYPE_INFO_HEADERS, false);

        KafkaTemplate<String, StudentRegistrationEvent> template =
                new KafkaTemplate<>(new DefaultKafkaProducerFactory<>(producerProps));

        StudentRegistrationEvent event = new StudentRegistrationEvent(
                "evt-1001",
                42L,
                "WTN-2026-42",
                "Karthik Nair",
                "ECE",
                "karthik.nair@wipro.example.com",
                Instant.now()
        );

        template.send("student-events", event.rollNumber(), event).get();

        // Poll until @KafkaListener processes the event (max 10s)
        long deadline = System.currentTimeMillis() + Duration.ofSeconds(10).toMillis();
        Optional<MarksAccount> persisted = Optional.empty();
        while (System.currentTimeMillis() < deadline) {
            persisted = marksAccountRepository.findByStudentId(42L);
            if (persisted.isPresent()) {
                break;
            }
            Thread.sleep(100);
        }

        assertThat(persisted).isPresent();
        assertThat(persisted.get().getRollNumber()).isEqualTo("WTN-2026-42");
        assertThat(persisted.get().getStatus()).isEqualTo("INITIALIZED");
        assertThat(persisted.get().getMarksObtained()).isZero();

        // Duplicate event with same studentId must not fail or create duplicate rows
        template.send("student-events", event.rollNumber(), event).get();
        Thread.sleep(400);
        assertThat(marksAccountRepository.count()).isEqualTo(1L);

        mockMvc.perform(get("/api/marks/student/42"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.studentName").value("Karthik Nair"))
                .andExpect(jsonPath("$.department").value("ECE"))
                .andExpect(jsonPath("$.status").value("INITIALIZED"));
    }
}
