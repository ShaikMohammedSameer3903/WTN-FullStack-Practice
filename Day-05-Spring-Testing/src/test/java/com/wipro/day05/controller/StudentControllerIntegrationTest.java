package com.wipro.day05.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.wipro.day05.dto.StudentRequest;
import com.wipro.day05.entity.Student;
import com.wipro.day05.repository.StudentRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.hamcrest.Matchers.hasSize;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
class StudentControllerIntegrationTest {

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
    void fullCrudFlow_CreateRetrieveUpdateDelete_WorksEndToEnd() throws Exception {
        StudentRequest createReq = new StudentRequest("Priya Nair", "ECE", "priya@wipro.edu", 89);

        String responseJson = mockMvc.perform(post("/api/students")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(createReq)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.studentName").value("Priya Nair"))
                .andReturn()
                .getResponse()
                .getContentAsString();

        Student created = objectMapper.readValue(responseJson, Student.class);
        Long id = created.getStudentId();

        mockMvc.perform(get("/api/students"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(1)));

        mockMvc.perform(get("/api/students/" + id))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.email").value("priya@wipro.edu"));

        StudentRequest updateReq = new StudentRequest("Priya Nair", "CSE", "priya@wipro.edu", 95);
        mockMvc.perform(put("/api/students/" + id)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(updateReq)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.department").value("CSE"))
                .andExpect(jsonPath("$.marks").value(95));

        mockMvc.perform(delete("/api/students/" + id))
                .andExpect(status().isNoContent());

        mockMvc.perform(get("/api/students/" + id))
                .andExpect(status().isNotFound());
    }

    @Test
    void createStudent_InvalidInput_Returns400() throws Exception {
        StudentRequest invalid = new StudentRequest("", "CSE", "not-an-email", 150);

        mockMvc.perform(post("/api/students")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(invalid)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.errors.studentName").exists())
                .andExpect(jsonPath("$.errors.email").exists())
                .andExpect(jsonPath("$.errors.marks").exists());
    }
}
