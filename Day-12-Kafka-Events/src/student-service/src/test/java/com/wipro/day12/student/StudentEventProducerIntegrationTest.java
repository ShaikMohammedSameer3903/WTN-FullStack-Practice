package com.wipro.day12.student;

import com.wipro.day12.student.event.StudentRegistrationEvent;
import org.apache.kafka.clients.consumer.Consumer;
import org.apache.kafka.clients.consumer.ConsumerRecord;
import org.apache.kafka.common.serialization.StringDeserializer;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.kafka.core.DefaultKafkaConsumerFactory;
import org.springframework.kafka.support.serializer.JsonDeserializer;
import org.springframework.kafka.test.EmbeddedKafkaBroker;
import org.springframework.kafka.test.context.EmbeddedKafka;
import org.springframework.kafka.test.utils.KafkaTestUtils;
import org.springframework.test.annotation.DirtiesContext;
import org.springframework.test.web.servlet.MockMvc;

import java.time.Duration;
import java.util.Map;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest(properties = {
        "spring.kafka.bootstrap-servers=${spring.embedded.kafka.brokers}"
})
@AutoConfigureMockMvc
@EmbeddedKafka(partitions = 1, topics = {"student-events"})
@DirtiesContext
class StudentEventProducerIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private EmbeddedKafkaBroker embeddedKafkaBroker;

    private Consumer<String, StudentRegistrationEvent> testConsumer;

    @AfterEach
    void tearDown() {
        if (testConsumer != null) {
            testConsumer.close();
        }
    }

    @Test
    void registerStudent_PublishesStudentRegistrationEventToKafka() throws Exception {
        Map<String, Object> consumerProps = KafkaTestUtils.consumerProps(
                "producer-verify-group", "true", embeddedKafkaBroker);
        JsonDeserializer<StudentRegistrationEvent> valueDeserializer =
                new JsonDeserializer<>(StudentRegistrationEvent.class, false);
        valueDeserializer.addTrustedPackages("*");

        testConsumer = new DefaultKafkaConsumerFactory<>(
                consumerProps,
                new StringDeserializer(),
                valueDeserializer
        ).createConsumer();
        embeddedKafkaBroker.consumeFromAnEmbeddedTopic(testConsumer, "student-events");

        String payload = """
                {
                  "rollNumber": "WTN-2026-01",
                  "studentName": "Ananya Iyer",
                  "department": "CSE",
                  "email": "ananya.iyer@wipro.example.com"
                }
                """;

        mockMvc.perform(post("/api/students/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(payload))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.rollNumber").value("WTN-2026-01"))
                .andExpect(jsonPath("$.studentName").value("Ananya Iyer"));

        ConsumerRecord<String, StudentRegistrationEvent> record = KafkaTestUtils.getSingleRecord(
                testConsumer, "student-events", Duration.ofSeconds(10));

        assertThat(record.key()).isEqualTo("WTN-2026-01");
        assertThat(record.value()).isNotNull();
        assertThat(record.value().studentName()).isEqualTo("Ananya Iyer");
        assertThat(record.value().department()).isEqualTo("CSE");
        assertThat(record.value().email()).isEqualTo("ananya.iyer@wipro.example.com");
        assertThat(record.value().eventId()).isNotBlank();
    }
}
