package com.wipro.studentmanagement.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.wipro.studentmanagement.config.CorsConfig;
import com.wipro.studentmanagement.config.SecurityConfig;
import com.wipro.studentmanagement.dto.StudentRequest;
import com.wipro.studentmanagement.dto.StudentResponse;
import com.wipro.studentmanagement.dto.StudentStatsResponse;
import com.wipro.studentmanagement.exception.StudentNotFoundException;
import com.wipro.studentmanagement.security.JwtAuthenticationFilter;
import com.wipro.studentmanagement.security.JwtService;
import com.wipro.studentmanagement.service.StudentService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.context.annotation.Import;
import org.springframework.data.domain.PageImpl;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import java.util.List;
import java.util.Map;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(StudentController.class)
@Import({SecurityConfig.class, CorsConfig.class, JwtService.class, JwtAuthenticationFilter.class})
class StudentControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Autowired
    private JwtService jwtService;

    @MockitoBean
    private StudentService studentService;

    private String bearerToken;

    @BeforeEach
    void setUp() {
        bearerToken = "Bearer " + jwtService.generateToken("testadmin", "ADMIN");
    }

    @Test
    void getAllStudents_WithoutToken_Returns401() throws Exception {
        mockMvc.perform(get("/api/students"))
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.status").value(401));
    }

    @Test
    void createStudent_Returns201() throws Exception {
        StudentRequest request = new StudentRequest("Aarav Sharma", "CSE", "aarav@wipro.edu", 90);
        StudentResponse response = new StudentResponse(1L, "Aarav Sharma", "CSE", "aarav@wipro.edu", 90);

        when(studentService.createStudent(any(StudentRequest.class))).thenReturn(response);

        mockMvc.perform(post("/api/students")
                        .header(HttpHeaders.AUTHORIZATION, bearerToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.studentName").value("Aarav Sharma"));
    }

    @Test
    void createStudent_WithEightSemesters_Returns201WithTotalCgpa() throws Exception {
        StudentRequest request = new StudentRequest("Aarav Sharma", "CSE", "aarav@wipro.edu", 90);
        request.setSemesterMarks(List.of(80, 85, 88, 90, 92, 91, 94, 96));
        request.setSemesterSgpas(List.of(8.0, 8.5, 8.8, 9.0, 9.2, 9.1, 9.4, 9.6));
        request.setTotalCgpa(8.95);

        StudentResponse response = new StudentResponse(
                1L, "Aarav Sharma", "CSE", "aarav@wipro.edu", 90,
                request.getSemesterMarks(), request.getSemesterSgpas(), 8.95
        );

        when(studentService.createStudent(any(StudentRequest.class))).thenReturn(response);

        mockMvc.perform(post("/api/students")
                        .header(HttpHeaders.AUTHORIZATION, bearerToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.totalCgpa").value(8.95))
                .andExpect(jsonPath("$.semesterMarks.length()").value(8))
                .andExpect(jsonPath("$.semesterSgpas.length()").value(8));
    }

    @Test
    void createStudent_ExceedsEightSemesters_Returns400() throws Exception {
        StudentRequest invalid = new StudentRequest("Aarav Sharma", "CSE", "aarav@wipro.edu", 90);
        invalid.setSemesterMarks(List.of(80, 81, 82, 83, 84, 85, 86, 87, 88));

        mockMvc.perform(post("/api/students")
                        .header(HttpHeaders.AUTHORIZATION, bearerToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(invalid)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.errors.semesterMarks").exists());
    }

    @Test
    void createStudent_InvalidData_Returns400() throws Exception {
        StudentRequest invalid = new StudentRequest("", "", "bad-email", 150);

        mockMvc.perform(post("/api/students")
                        .header(HttpHeaders.AUTHORIZATION, bearerToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(invalid)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.errors").exists());
    }

    @Test
    void createStudent_ExceedsMaxLength_Returns400() throws Exception {
        String longName = "A".repeat(101);
        StudentRequest invalid = new StudentRequest(longName, "CSE", "aarav@wipro.edu", 90);

        mockMvc.perform(post("/api/students")
                        .header(HttpHeaders.AUTHORIZATION, bearerToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(invalid)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.errors.studentName").exists());
    }

    @Test
    void createStudent_BrokenJson_Returns400() throws Exception {
        mockMvc.perform(post("/api/students")
                        .header(HttpHeaders.AUTHORIZATION, bearerToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{broken json"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.status").value(400));
    }

    @Test
    void getAllStudents_Returns200() throws Exception {
        StudentResponse response = new StudentResponse(1L, "Aarav Sharma", "CSE", "aarav@wipro.edu", 90);
        when(studentService.getAllStudents(0, 10, "studentId", "asc"))
                .thenReturn(new PageImpl<>(List.of(response)));

        mockMvc.perform(get("/api/students")
                        .header(HttpHeaders.AUTHORIZATION, bearerToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.content[0].email").value("aarav@wipro.edu"));
    }

    @Test
    void getAllStudents_NegativePage_Returns400() throws Exception {
        when(studentService.getAllStudents(-1, 10, "studentId", "asc"))
                .thenThrow(new IllegalArgumentException("Page index must be >= 0 and page size must be >= 1."));

        mockMvc.perform(get("/api/students?page=-1")
                        .header(HttpHeaders.AUTHORIZATION, bearerToken))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.status").value(400));
    }

    @Test
    void getAllStudents_InvalidSortBy_Returns400() throws Exception {
        when(studentService.getAllStudents(0, 10, "invalidField", "asc"))
                .thenThrow(new IllegalArgumentException("Invalid sort field: 'invalidField'"));

        mockMvc.perform(get("/api/students?sortBy=invalidField")
                        .header(HttpHeaders.AUTHORIZATION, bearerToken))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.status").value(400));
    }

    @Test
    void getStudentStats_Returns200() throws Exception {
        StudentStatsResponse stats = new StudentStatsResponse(120L, 84.5, Map.of("CSE", 70L, "ECE", 50L));
        when(studentService.getStudentStats()).thenReturn(stats);

        mockMvc.perform(get("/api/students/stats")
                        .header(HttpHeaders.AUTHORIZATION, bearerToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.totalStudents").value(120))
                .andExpect(jsonPath("$.averageMarks").value(84.5))
                .andExpect(jsonPath("$.departmentCounts.CSE").value(70));
    }

    @Test
    void getStudentById_InvalidType_Returns400() throws Exception {
        mockMvc.perform(get("/api/students/abc")
                        .header(HttpHeaders.AUTHORIZATION, bearerToken))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.status").value(400));
    }

    @Test
    void searchStudents_MissingParam_Returns400() throws Exception {
        mockMvc.perform(get("/api/students/search")
                        .header(HttpHeaders.AUTHORIZATION, bearerToken))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.status").value(400));
    }

    @Test
    void unknownEndpoint_WithToken_Returns404() throws Exception {
        mockMvc.perform(get("/api/unknown")
                        .header(HttpHeaders.AUTHORIZATION, bearerToken))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.status").value(404));
    }

    @Test
    void getStudentById_NotFound_Returns404() throws Exception {
        when(studentService.getStudentById(99L)).thenThrow(new StudentNotFoundException(99L));

        mockMvc.perform(get("/api/students/99")
                        .header(HttpHeaders.AUTHORIZATION, bearerToken))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.status").value(404));
    }

    @Test
    void deleteStudent_Returns204() throws Exception {
        mockMvc.perform(delete("/api/students/1")
                        .header(HttpHeaders.AUTHORIZATION, bearerToken))
                .andExpect(status().isNoContent());
    }

    @Test
    void studentsAliasEndpoints_CrudFlow_ReturnsExpectedStatuses() throws Exception {
        StudentRequest request = new StudentRequest("Aarav Sharma", "CSE", "aarav@wipro.edu", 90);
        StudentResponse response = new StudentResponse(1L, "Aarav Sharma", "CSE", "aarav@wipro.edu", 90);

        when(studentService.getAllStudents(0, 10, "studentId", "asc"))
                .thenReturn(new PageImpl<>(List.of(response)));
        when(studentService.getStudentById(1L)).thenReturn(response);
        when(studentService.createStudent(any(StudentRequest.class))).thenReturn(response);
        when(studentService.updateStudent(any(Long.class), any(StudentRequest.class))).thenReturn(response);

        mockMvc.perform(get("/students").header(HttpHeaders.AUTHORIZATION, bearerToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.content[0].studentId").value(1));

        mockMvc.perform(get("/students/1").header(HttpHeaders.AUTHORIZATION, bearerToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.studentName").value("Aarav Sharma"));

        mockMvc.perform(post("/students")
                        .header(HttpHeaders.AUTHORIZATION, bearerToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.email").value("aarav@wipro.edu"));

        mockMvc.perform(put("/students/1")
                        .header(HttpHeaders.AUTHORIZATION, bearerToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.marks").value(90));

        mockMvc.perform(delete("/students/1").header(HttpHeaders.AUTHORIZATION, bearerToken))
                .andExpect(status().isNoContent());
    }
}
