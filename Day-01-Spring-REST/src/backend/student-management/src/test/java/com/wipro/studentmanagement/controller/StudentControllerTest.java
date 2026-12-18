package com.wipro.studentmanagement.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.wipro.studentmanagement.dto.StudentRequest;
import com.wipro.studentmanagement.dto.StudentResponse;
import com.wipro.studentmanagement.exception.StudentNotFoundException;
import com.wipro.studentmanagement.service.StudentService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.data.domain.PageImpl;
import org.springframework.http.MediaType;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import java.util.List;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(StudentController.class)
class StudentControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockitoBean
    private StudentService studentService;

    @Test
    void createStudent_Returns201() throws Exception {
        StudentRequest request = new StudentRequest("Aarav Sharma", "CSE", "aarav@wipro.edu", 90);
        StudentResponse response = new StudentResponse(1L, "Aarav Sharma", "CSE", "aarav@wipro.edu", 90);

        when(studentService.createStudent(any(StudentRequest.class))).thenReturn(response);

        mockMvc.perform(post("/api/students")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.studentName").value("Aarav Sharma"));
    }

    @Test
    void createStudent_InvalidData_Returns400() throws Exception {
        StudentRequest invalid = new StudentRequest("", "", "bad-email", 150);

        mockMvc.perform(post("/api/students")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(invalid)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.errors").exists());
    }

    @Test
    void getAllStudents_Returns200() throws Exception {
        StudentResponse response = new StudentResponse(1L, "Aarav Sharma", "CSE", "aarav@wipro.edu", 90);
        when(studentService.getAllStudents(0, 10, "studentId", "asc"))
                .thenReturn(new PageImpl<>(List.of(response)));

        mockMvc.perform(get("/api/students"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.content[0].email").value("aarav@wipro.edu"));
    }

    @Test
    void getStudentById_NotFound_Returns404() throws Exception {
        when(studentService.getStudentById(99L)).thenThrow(new StudentNotFoundException(99L));

        mockMvc.perform(get("/api/students/99"))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.status").value(404));
    }

    @Test
    void deleteStudent_Returns204() throws Exception {
        mockMvc.perform(delete("/api/students/1"))
                .andExpect(status().isNoContent());
    }
}
