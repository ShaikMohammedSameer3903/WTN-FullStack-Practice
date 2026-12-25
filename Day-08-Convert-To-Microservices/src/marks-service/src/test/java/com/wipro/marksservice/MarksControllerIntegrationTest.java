package com.wipro.marksservice;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
class MarksControllerIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Test
    void shouldCreateAndQueryMarksByStudent() throws Exception {
        mockMvc.perform(post("/api/marks")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"studentId": 1, "courseId": 10, "score": 94, "semester": "Sem-5"}
                                """))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.grade").value("A+"))
                .andExpect(jsonPath("$.studentId").value(1));

        mockMvc.perform(get("/api/marks/student/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].courseId").value(10))
                .andExpect(jsonPath("$[0].score").value(94));
    }

    @Test
    void shouldRejectOutOfRangeScore() throws Exception {
        mockMvc.perform(post("/api/marks")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"studentId": 1, "courseId": 10, "score": 120, "semester": "Sem-5"}
                                """))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.fieldErrors.score").exists());
    }
}
