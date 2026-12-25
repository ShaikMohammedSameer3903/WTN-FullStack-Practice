package com.wipro.capstone.student;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.wipro.capstone.student.dto.LoginRequest;
import com.wipro.capstone.student.dto.RegisterUserRequest;
import com.wipro.capstone.student.dto.StudentRequest;
import com.wipro.capstone.student.entity.Role;
import com.wipro.capstone.student.entity.UserAccount;
import com.wipro.capstone.student.event.StudentEventProducer;
import com.wipro.capstone.student.repository.StudentRepository;
import com.wipro.capstone.student.repository.UserRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class StudentAndAuthControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private StudentRepository studentRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @MockBean
    private StudentEventProducer studentEventProducer;

    @BeforeEach
    void setUp() {
        studentRepository.deleteAll();
        userRepository.deleteAll();

        createUser("admin", "Admin@123", "admin@wipro.edu", Role.ROLE_ADMIN);
        createUser("faculty1", "Faculty@123", "faculty@wipro.edu", Role.ROLE_FACULTY);
        createUser("student1", "Student@123", "student@wipro.edu", Role.ROLE_STUDENT);
    }

    private void createUser(String username, String password, String email, Role role) {
        UserAccount user = new UserAccount();
        user.setUsername(username);
        user.setPasswordHash(passwordEncoder.encode(password));
        user.setFullName(username);
        user.setEmail(email);
        user.setRole(role);
        userRepository.save(user);
    }

    private String loginAndGetToken(String username, String password) throws Exception {
        String response = mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(new LoginRequest(username, password))))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.token").isNotEmpty())
                .andReturn().getResponse().getContentAsString();
        return objectMapper.readTree(response).get("token").asText();
    }

    @Test
    void studentRegistrationEndpointIssuesStudentJwt() throws Exception {
        RegisterUserRequest req = new RegisterUserRequest(
                "newstudent", "Pass@123", "New Student", "newstudent@wipro.edu");

        mockMvc.perform(post("/api/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(req)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.role").value("ROLE_STUDENT"))
                .andExpect(jsonPath("$.token").isNotEmpty());
    }

    @Test
    void enforcesRbacAcrossAdminFacultyAndStudentRoles() throws Exception {
        mockMvc.perform(get("/api/students")).andExpect(status().isUnauthorized());

        String studentToken = loginAndGetToken("student1", "Student@123");
        String facultyToken = loginAndGetToken("faculty1", "Faculty@123");
        String adminToken = loginAndGetToken("admin", "Admin@123");

        StudentRequest createReq = new StudentRequest(
                "WTN2026CSE099", "Rohan Das", "CSE", "rohan.das@wipro.edu", 91, "9988776655");

        // Student role cannot create student -> 403
        mockMvc.perform(post("/api/students")
                        .header("Authorization", "Bearer " + studentToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(createReq)))
                .andExpect(status().isForbidden());

        // Faculty can create student -> 201
        String createdBody = mockMvc.perform(post("/api/students")
                        .header("Authorization", "Bearer " + facultyToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(createReq)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.studentName").value("Rohan Das"))
                .andReturn().getResponse().getContentAsString();

        Long studentId = objectMapper.readTree(createdBody).get("studentId").asLong();

        // Student can view students -> 200
        mockMvc.perform(get("/api/students")
                        .header("Authorization", "Bearer " + studentToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.content[0].rollNumber").value("WTN2026CSE099"));

        // Faculty cannot delete -> 403
        mockMvc.perform(delete("/api/students/" + studentId)
                        .header("Authorization", "Bearer " + facultyToken))
                .andExpect(status().isForbidden());

        // Admin can delete -> 204
        mockMvc.perform(delete("/api/students/" + studentId)
                        .header("Authorization", "Bearer " + adminToken))
                .andExpect(status().isNoContent());
    }
}
