package com.wipro.monolith;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

/**
 * End-to-end integration test verifying all four monolith modules (Department, Student, Course, Marks).
 */
@SpringBootTest
@AutoConfigureMockMvc
class MonolithModulesIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    void shouldCreateDepartmentStudentCourseAndMarksInMonolith() throws Exception {
        // 1. Create Department
        MvcResult deptResult = mockMvc.perform(post("/api/departments")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"code": "CSE", "name": "Computer Science", "hodName": "Dr. Rao"}
                                """))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.code").value("CSE"))
                .andReturn();
        long deptId = readId(deptResult);

        // 2. Create Student linked to Department
        MvcResult studentResult = mockMvc.perform(post("/api/students")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"name": "Aarav Sharma", "email": "aarav@wipro.edu", "departmentId": %d}
                                """.formatted(deptId)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.departmentCode").value("CSE"))
                .andReturn();
        long studentId = readId(studentResult);

        // 3. Create Course linked to Department
        MvcResult courseResult = mockMvc.perform(post("/api/courses")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"code": "CS101", "title": "Spring Boot Architecture", "credits": 4, "departmentId": %d}
                                """.formatted(deptId)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.code").value("CS101"))
                .andReturn();
        long courseId = readId(courseResult);

        // 4. Record Marks joining Student and Course
        mockMvc.perform(post("/api/marks")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"studentId": %d, "courseId": %d, "score": 92, "semester": "Sem-5"}
                                """.formatted(studentId, courseId)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.studentName").value("Aarav Sharma"))
                .andExpect(jsonPath("$.courseCode").value("CS101"))
                .andExpect(jsonPath("$.grade").value("A+"));

        // 5. Query Marks by Student
        mockMvc.perform(get("/api/marks/student/{id}", studentId))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].score").value(92))
                .andExpect(jsonPath("$[0].semester").value("Sem-5"));
    }

    @Test
    void shouldReturnNotFoundWhenDepartmentMissing() throws Exception {
        mockMvc.perform(post("/api/students")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"name": "Neha", "email": "neha@wipro.edu", "departmentId": 9999}
                                """))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.message").value("Department not found with id: 9999"));
    }

    @Test
    void shouldRejectInvalidMarksScore() throws Exception {
        mockMvc.perform(post("/api/marks")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"studentId": 1, "courseId": 1, "score": 150, "semester": "Sem-5"}
                                """))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.fieldErrors.score").exists());
    }

    private long readId(MvcResult result) throws Exception {
        JsonNode node = objectMapper.readTree(result.getResponse().getContentAsString());
        return node.get("id").asLong();
    }
}
