package com.wipro.capstone.course;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.wipro.capstone.course.dto.CourseRequest;
import com.wipro.capstone.course.repository.CourseRepository;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;

import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import java.util.Date;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class CourseControllerTest {

    private static final String SECRET = "TestCapstoneJwtSecretKeyThatIsAtLeast32BytesLong!";

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Autowired
    private CourseRepository courseRepository;

    @BeforeEach
    void cleanDb() {
        courseRepository.deleteAll();
    }

    private String tokenFor(String username, String role) {
        SecretKey key = Keys.hmacShaKeyFor(SECRET.getBytes(StandardCharsets.UTF_8));
        return Jwts.builder()
                .subject(username)
                .claim("role", role)
                .issuedAt(new Date())
                .expiration(new Date(System.currentTimeMillis() + 300_000))
                .signWith(key)
                .compact();
    }

    @Test
    void unauthenticatedRequestReturns401() throws Exception {
        mockMvc.perform(get("/api/courses"))
                .andExpect(status().isUnauthorized());
    }

    @Test
    void studentCannotCreateCourse_returns403() throws Exception {
        CourseRequest req = new CourseRequest(
                "CS301", "Microservices", "CSE", 4, "Dr. Rao", 60, "Core course");

        mockMvc.perform(post("/api/courses")
                        .header("Authorization", "Bearer " + tokenFor("student1", "ROLE_STUDENT"))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(req)))
                .andExpect(status().isForbidden());
    }

    @Test
    void facultyCanCreateAndReadCourse_butCannotDelete() throws Exception {
        CourseRequest req = new CourseRequest(
                "CS302", "Distributed Systems", "CSE", 4, "Prof. Nair", 50, "Kafka & Raft");

        String body = mockMvc.perform(post("/api/courses")
                        .header("Authorization", "Bearer " + tokenFor("faculty1", "ROLE_FACULTY"))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(req)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.courseCode").value("CS302"))
                .andReturn().getResponse().getContentAsString();

        Long id = objectMapper.readTree(body).get("courseId").asLong();

        mockMvc.perform(get("/api/courses")
                        .header("Authorization", "Bearer " + tokenFor("student1", "ROLE_STUDENT")))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].courseCode").value("CS302"));

        mockMvc.perform(delete("/api/courses/" + id)
                        .header("Authorization", "Bearer " + tokenFor("faculty1", "ROLE_FACULTY")))
                .andExpect(status().isForbidden());

        mockMvc.perform(delete("/api/courses/" + id)
                        .header("Authorization", "Bearer " + tokenFor("admin", "ROLE_ADMIN")))
                .andExpect(status().isNoContent());
    }
}
