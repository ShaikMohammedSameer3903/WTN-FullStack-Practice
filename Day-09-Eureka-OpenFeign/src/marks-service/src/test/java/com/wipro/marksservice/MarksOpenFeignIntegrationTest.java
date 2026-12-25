package com.wipro.marksservice;

import com.wipro.marksservice.client.CourseClient;
import com.wipro.marksservice.client.CourseSummary;
import com.wipro.marksservice.client.StudentClient;
import com.wipro.marksservice.client.StudentSummary;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import java.util.Map;

import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
class MarksOpenFeignIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private StudentClient studentClient;

    @MockBean
    private CourseClient courseClient;

    @Test
    void shouldEnrichMarksUsingOpenFeignClients() throws Exception {
        when(studentClient.getStudentById(1L))
                .thenReturn(new StudentSummary(1L, "Aarav Sharma", "aarav@wipro.edu", "CSE"));
        when(courseClient.getCourseById(2L))
                .thenReturn(new CourseSummary(2L, "CS201", "Service Discovery & OpenFeign", 4, "CSE"));

        mockMvc.perform(post("/api/marks")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"studentId": 1, "courseId": 2, "score": 91, "semester": "Sem-5"}
                                """))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.studentName").value("Aarav Sharma"))
                .andExpect(jsonPath("$.courseCode").value("CS201"))
                .andExpect(jsonPath("$.grade").value("A+"));

        mockMvc.perform(get("/api/marks/student/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].courseTitle").value("Service Discovery & OpenFeign"));

        verify(studentClient, org.mockito.Mockito.times(2)).getStudentById(1L);
        verify(courseClient, org.mockito.Mockito.times(2)).getCourseById(2L);
    }

    @Test
    void shouldForwardLoadBalancerCheckViaStudentClient() throws Exception {
        when(studentClient.getInstanceInfo())
                .thenReturn(Map.of("service", "student-service", "port", "8081"));

        mockMvc.perform(get("/api/marks/lb-check"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.service").value("student-service"))
                .andExpect(jsonPath("$.port").value("8081"));
    }
}
