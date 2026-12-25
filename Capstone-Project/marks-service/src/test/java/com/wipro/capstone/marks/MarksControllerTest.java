package com.wipro.capstone.marks;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.wipro.capstone.marks.dto.MarkRequest;
import com.wipro.capstone.marks.repository.MarkRecordRepository;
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
class MarksControllerTest {

    private static final String SECRET = "TestCapstoneJwtSecretKeyThatIsAtLeast32BytesLong!";

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Autowired
    private MarkRecordRepository markRecordRepository;

    @BeforeEach
    void cleanDb() {
        markRecordRepository.deleteAll();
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
    void enforcesRbacForMarksAndNotifications() throws Exception {
        mockMvc.perform(get("/api/marks")).andExpect(status().isUnauthorized());

        MarkRequest req = new MarkRequest(1L, "Aarav Verma", 1L, "CS301", "FINAL", 90, 100, "Great work");

        // Student cannot post marks or view admin/faculty notification feed -> 403
        mockMvc.perform(post("/api/marks")
                        .header("Authorization", "Bearer " + tokenFor("student1", "ROLE_STUDENT"))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(req)))
                .andExpect(status().isForbidden());

        mockMvc.perform(get("/api/marks/notifications")
                        .header("Authorization", "Bearer " + tokenFor("student1", "ROLE_STUDENT")))
                .andExpect(status().isForbidden());

        // Faculty can create marks -> 201
        String created = mockMvc.perform(post("/api/marks")
                        .header("Authorization", "Bearer " + tokenFor("faculty1", "ROLE_FACULTY"))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(req)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.grade").value("A+"))
                .andReturn().getResponse().getContentAsString();

        Long markId = objectMapper.readTree(created).get("markId").asLong();

        // Student can view summary -> 200
        mockMvc.perform(get("/api/marks/student/1/summary")
                        .header("Authorization", "Bearer " + tokenFor("student1", "ROLE_STUDENT")))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("PASS"))
                .andExpect(jsonPath("$.overallGrade").value("A+"));

        // Faculty cannot delete mark -> 403; Admin can delete -> 204
        mockMvc.perform(delete("/api/marks/" + markId)
                        .header("Authorization", "Bearer " + tokenFor("faculty1", "ROLE_FACULTY")))
                .andExpect(status().isForbidden());

        mockMvc.perform(delete("/api/marks/" + markId)
                        .header("Authorization", "Bearer " + tokenFor("admin", "ROLE_ADMIN")))
                .andExpect(status().isNoContent());
    }
}
