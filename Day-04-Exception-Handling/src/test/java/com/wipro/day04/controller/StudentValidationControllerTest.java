package com.wipro.day04.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.wipro.day04.dto.StudentRequest;
import com.wipro.day04.entity.Student;
import com.wipro.day04.exception.DuplicateStudentException;
import com.wipro.day04.exception.InvalidMarksException;
import com.wipro.day04.exception.StudentNotFoundException;
import com.wipro.day04.service.StudentService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(StudentController.class)
class StudentValidationControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockitoBean
    private StudentService studentService;

    @Test
    void createStudent_ValidPayload_Returns201() throws Exception {
        StudentRequest request = new StudentRequest("Aarav Sharma", "CSE", "aarav@wipro.edu", 92);
        Student saved = new Student(1L, "Aarav Sharma", "CSE", "aarav@wipro.edu", 92);
        when(studentService.createStudent(any(StudentRequest.class))).thenReturn(saved);

        mockMvc.perform(post("/api/students")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.studentName").value("Aarav Sharma"));
    }

    @Test
    void createStudent_EmptyNameBadEmailInvalidMarks_Returns400WithFieldErrors() throws Exception {
        StudentRequest invalid = new StudentRequest("", "CSE", "invalid-email", 150);

        mockMvc.perform(post("/api/students")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(invalid)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.status").value(400))
                .andExpect(jsonPath("$.message").value("Validation failed"))
                .andExpect(jsonPath("$.errors.studentName").exists())
                .andExpect(jsonPath("$.errors.email").exists())
                .andExpect(jsonPath("$.errors.marks").exists());
    }

    @Test
    void createStudent_NegativeMarks_Returns400() throws Exception {
        StudentRequest invalid = new StudentRequest("Aarav", "CSE", "aarav@wipro.edu", -1);

        mockMvc.perform(post("/api/students")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(invalid)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.errors.marks").exists());
    }

    @Test
    void createStudent_DuplicateEmail_Returns409Conflict() throws Exception {
        StudentRequest request = new StudentRequest("Aarav", "CSE", "aarav@wipro.edu", 90);
        when(studentService.createStudent(any(StudentRequest.class)))
                .thenThrow(new DuplicateStudentException("A student with email 'aarav@wipro.edu' already exists."));

        mockMvc.perform(post("/api/students")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isConflict())
                .andExpect(jsonPath("$.status").value(409))
                .andExpect(jsonPath("$.error").value("Conflict"));
    }

    @Test
    void getStudentById_NotFound_Returns404() throws Exception {
        when(studentService.getStudentById(99L)).thenThrow(new StudentNotFoundException(99L));

        mockMvc.perform(get("/api/students/99"))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.status").value(404))
                .andExpect(jsonPath("$.message").value("Student not found with ID: 99"));
    }

    @Test
    void updateMarks_InvalidMarksException_Returns400() throws Exception {
        when(studentService.updateMarks(1L, 120))
                .thenThrow(new InvalidMarksException("Marks must be between 0 and 100. Received: 120"));

        mockMvc.perform(patch("/api/students/1/marks?marks=120"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.status").value(400))
                .andExpect(jsonPath("$.message").value("Marks must be between 0 and 100. Received: 120"));
    }

    @Test
    void getStudentById_TypeMismatch_Returns400() throws Exception {
        mockMvc.perform(get("/api/students/not-a-number"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.status").value(400));
    }
}
