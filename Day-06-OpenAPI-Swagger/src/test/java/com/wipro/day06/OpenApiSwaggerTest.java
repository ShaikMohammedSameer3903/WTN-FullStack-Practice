package com.wipro.day06;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.wipro.day06.dto.StudentRequest;
import com.wipro.day06.dto.StudentResponse;
import com.wipro.day06.repository.StudentRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.hamcrest.Matchers.containsString;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
class OpenApiSwaggerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Autowired
    private StudentRepository studentRepository;

    @BeforeEach
    void setUp() {
        studentRepository.deleteAll();
    }

    @Test
    void openApiSpec_IsGeneratedWithAllEndpointsAndSchemas() throws Exception {
        mockMvc.perform(get("/v3/api-docs"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.info.title").value("Student Management OpenAPI Specification"))
                .andExpect(jsonPath("$.paths['/api/students'].get").exists())
                .andExpect(jsonPath("$.paths['/api/students'].post").exists())
                .andExpect(jsonPath("$.paths['/api/students/{id}'].get").exists())
                .andExpect(jsonPath("$.paths['/api/students/{id}'].put").exists())
                .andExpect(jsonPath("$.paths['/api/students/{id}'].delete").exists())
                .andExpect(jsonPath("$.components.schemas.StudentRequest").exists())
                .andExpect(jsonPath("$.components.schemas.StudentResponse").exists())
                .andExpect(jsonPath("$.components.schemas.ErrorResponse").exists());
    }

    @Test
    void swaggerUi_IsAccessible() throws Exception {
        mockMvc.perform(get("/swagger-ui/index.html"))
                .andExpect(status().isOk())
                .andExpect(content().string(containsString("Swagger UI")));
    }

    @Test
    void crudEndpoints_ExecuteAndReturnDocumentedStatuses() throws Exception {
        StudentRequest req = new StudentRequest("Aarav Sharma", "CSE", "aarav@wipro.edu", 92);

        String createdJson = mockMvc.perform(post("/api/students")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(req)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.studentName").value("Aarav Sharma"))
                .andReturn()
                .getResponse()
                .getContentAsString();

        StudentResponse created = objectMapper.readValue(createdJson, StudentResponse.class);

        mockMvc.perform(get("/api/students/" + created.getStudentId()))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.marks").value(92));

        StudentRequest updated = new StudentRequest("Aarav Sharma", "IT", "aarav@wipro.edu", 96);
        mockMvc.perform(put("/api/students/" + created.getStudentId())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(updated)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.department").value("IT"));

        mockMvc.perform(delete("/api/students/" + created.getStudentId()))
                .andExpect(status().isNoContent());

        mockMvc.perform(get("/api/students/" + created.getStudentId()))
                .andExpect(status().isNotFound());
    }
}
