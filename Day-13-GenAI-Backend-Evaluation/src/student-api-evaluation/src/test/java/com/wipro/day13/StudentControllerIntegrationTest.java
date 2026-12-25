package com.wipro.day13;

import com.wipro.day13.repository.StudentRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

import static org.hamcrest.Matchers.hasSize;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
class StudentControllerIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private StudentRepository studentRepository;

    @BeforeEach
    void cleanDatabase() {
        studentRepository.deleteAll();
    }

    @Test
    void crudLifecycleAndAnalyticsEndpoints_ReturnExpectedResponses() throws Exception {
        String createPayload = """
                {
                  "rollNumber": "WTN-1301",
                  "studentName": "Ananya Iyer",
                  "department": "CSE",
                  "email": "ananya@wipro.example.com",
                  "marks": 93
                }
                """;

        MvcResult created = mockMvc.perform(post("/api/students")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(createPayload))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").isNumber())
                .andExpect(jsonPath("$.rollNumber").value("WTN-1301"))
                .andExpect(jsonPath("$.marks").value(93))
                .andReturn();

        String body = created.getResponse().getContentAsString();
        Long id = com.jayway.jsonpath.JsonPath.parse(body).read("$.id", Long.class);

        mockMvc.perform(get("/api/students/{id}", id))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.studentName").value("Ananya Iyer"));

        mockMvc.perform(get("/api/students/department/CSE"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(1)));

        mockMvc.perform(get("/api/students/top").param("minMarks", "90"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].rollNumber").value("WTN-1301"));

        mockMvc.perform(get("/api/students/summary/departments"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].department").value("CSE"))
                .andExpect(jsonPath("$[0].studentCount").value(1));

        String updatePayload = """
                {
                  "rollNumber": "WTN-1301",
                  "studentName": "Ananya Iyer",
                  "department": "CSE",
                  "email": "ananya@wipro.example.com",
                  "marks": 96
                }
                """;

        mockMvc.perform(put("/api/students/{id}", id)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(updatePayload))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.marks").value(96));

        mockMvc.perform(delete("/api/students/{id}", id))
                .andExpect(status().isNoContent());

        mockMvc.perform(get("/api/students/{id}", id))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.error").value("NOT_FOUND"));
    }

    @Test
    void negativeCases_ValidationConflictMalformedJsonTypeMismatch_ReturnStructuredErrors() throws Exception {
        // 1. Validation failure (400)
        String invalidPayload = """
                {
                  "rollNumber": "",
                  "studentName": "Rohan",
                  "department": "ECE",
                  "email": "not-an-email",
                  "marks": 150
                }
                """;

        mockMvc.perform(post("/api/students")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(invalidPayload))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.error").value("VALIDATION_ERROR"))
                .andExpect(jsonPath("$.fieldErrors.rollNumber").exists())
                .andExpect(jsonPath("$.fieldErrors.email").exists())
                .andExpect(jsonPath("$.fieldErrors.marks").exists());

        // 2. Malformed JSON (400)
        mockMvc.perform(post("/api/students")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{ \"rollNumber\": "))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.error").value("BAD_REQUEST"));

        // 3. Path variable type mismatch (400)
        mockMvc.perform(get("/api/students/not-a-number"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.error").value("BAD_REQUEST"));

        // 4. Duplicate rollNumber conflict (409)
        String validPayload = """
                {
                  "rollNumber": "WTN-1305",
                  "studentName": "Meera Nair",
                  "department": "IT",
                  "email": "meera@wipro.example.com",
                  "marks": 84
                }
                """;
        mockMvc.perform(post("/api/students")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(validPayload))
                .andExpect(status().isCreated());

        mockMvc.perform(post("/api/students")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(validPayload))
                .andExpect(status().isConflict())
                .andExpect(jsonPath("$.error").value("CONFLICT"));
    }
}
