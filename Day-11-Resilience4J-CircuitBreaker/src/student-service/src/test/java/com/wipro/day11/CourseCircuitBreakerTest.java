package com.wipro.day11;

import com.wipro.day11.client.CourseServiceClient;
import com.wipro.day11.dto.CourseDto;
import com.wipro.day11.service.StudentCourseService;
import io.github.resilience4j.circuitbreaker.CircuitBreaker;
import io.github.resilience4j.circuitbreaker.CircuitBreakerRegistry;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.web.client.RestClientException;

import java.util.List;
import java.util.concurrent.CopyOnWriteArrayList;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class CourseCircuitBreakerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private CircuitBreakerRegistry circuitBreakerRegistry;

    @MockBean
    private CourseServiceClient courseServiceClient;

    private CircuitBreaker circuitBreaker;
    private List<CircuitBreaker.StateTransition> transitions;

    @BeforeEach
    void setUp() {
        circuitBreaker = circuitBreakerRegistry.circuitBreaker(StudentCourseService.COURSE_CB);
        circuitBreaker.reset();
        transitions = new CopyOnWriteArrayList<>();
        circuitBreaker.getEventPublisher().onStateTransition(event ->
                transitions.add(event.getStateTransition()));
    }

    @Test
    void closedState_HealthyCourseService_ReturnsLiveCoursesAndStaysClosed() throws Exception {
        List<CourseDto> liveCourses = List.of(
                new CourseDto(101L, "CS-301", "Distributed Systems", 4),
                new CourseDto(102L, "CS-302", "Cloud Microservices", 3)
        );
        when(courseServiceClient.getCoursesByDepartment("CSE")).thenReturn(liveCourses);

        mockMvc.perform(get("/api/students/1/courses"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.fallbackActive").value(false))
                .andExpect(jsonPath("$.circuitState").value("CLOSED"))
                .andExpect(jsonPath("$.courses[0].code").value("CS-301"));

        assertThat(circuitBreaker.getState()).isEqualTo(CircuitBreaker.State.CLOSED);
        assertThat(transitions).isEmpty();
    }

    @Test
    void closedToOpen_FailureThresholdExceeded_OpensCircuitAndShortCircuitsCalls() throws Exception {
        when(courseServiceClient.getCoursesByDepartment("CSE"))
                .thenThrow(new RestClientException("Course Service connection refused"));

        // slidingWindowSize = 4, minimumNumberOfCalls = 4, failureRateThreshold = 50
        for (int i = 0; i < 4; i++) {
            mockMvc.perform(get("/api/students/1/courses"))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.fallbackActive").value(true))
                    .andExpect(jsonPath("$.courses[0].code").value("FALLBACK-101"));
        }

        assertThat(circuitBreaker.getState()).isEqualTo(CircuitBreaker.State.OPEN);
        assertThat(transitions).contains(CircuitBreaker.StateTransition.CLOSED_TO_OPEN);

        // 5th call while OPEN must be short-circuited without calling CourseServiceClient
        mockMvc.perform(get("/api/students/1/courses"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.fallbackActive").value(true))
                .andExpect(jsonPath("$.circuitState").value("OPEN"))
                .andExpect(jsonPath("$.message").value(org.hamcrest.Matchers.containsString("CallNotPermittedException")));

        verify(courseServiceClient, times(4)).getCoursesByDepartment("CSE");
    }

    @Test
    void openToHalfOpenToClosed_AfterWaitDuration_RecoversWhenCourseServiceRecovers() throws Exception {
        when(courseServiceClient.getCoursesByDepartment("CSE"))
                .thenThrow(new RestClientException("Course Service down"));

        for (int i = 0; i < 4; i++) {
            mockMvc.perform(get("/api/students/1/courses"))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.fallbackActive").value(true));
        }
        assertThat(circuitBreaker.getState()).isEqualTo(CircuitBreaker.State.OPEN);

        // Wait longer than test waitDurationInOpenState (300ms)
        Thread.sleep(450);

        List<CourseDto> recoveredCourses = List.of(
                new CourseDto(201L, "CS-401", "Resilient Cloud Architecture", 4)
        );
        org.mockito.Mockito.doReturn(recoveredCourses)
                .when(courseServiceClient)
                .getCoursesByDepartment("CSE");

        // Permitted call 1 of 2 transitions OPEN -> HALF_OPEN
        mockMvc.perform(get("/api/students/1/courses"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.fallbackActive").value(false))
                .andExpect(jsonPath("$.courses[0].code").value("CS-401"));

        assertThat(circuitBreaker.getState()).isEqualTo(CircuitBreaker.State.HALF_OPEN);

        // Permitted call 2 of 2 succeeds -> transitions HALF_OPEN -> CLOSED upon return
        mockMvc.perform(get("/api/students/1/courses"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.fallbackActive").value(false))
                .andExpect(jsonPath("$.courses[0].code").value("CS-401"));

        assertThat(circuitBreaker.getState()).isEqualTo(CircuitBreaker.State.CLOSED);
        mockMvc.perform(get("/api/circuit-breaker/status"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.state").value("CLOSED"));
        assertThat(transitions).containsExactly(
                CircuitBreaker.StateTransition.CLOSED_TO_OPEN,
                CircuitBreaker.StateTransition.OPEN_TO_HALF_OPEN,
                CircuitBreaker.StateTransition.HALF_OPEN_TO_CLOSED
        );
    }

    @Test
    void halfOpenToOpen_WhenCourseServiceStillFailing_ReopensCircuit() throws Exception {
        when(courseServiceClient.getCoursesByDepartment("CSE"))
                .thenThrow(new RestClientException("Course Service timeout"));

        for (int i = 0; i < 4; i++) {
            mockMvc.perform(get("/api/students/1/courses")).andExpect(status().isOk());
        }
        assertThat(circuitBreaker.getState()).isEqualTo(CircuitBreaker.State.OPEN);

        Thread.sleep(450);

        // 2 permitted calls in HALF_OPEN both fail -> HALF_OPEN -> OPEN
        for (int i = 0; i < 2; i++) {
            mockMvc.perform(get("/api/students/1/courses"))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.fallbackActive").value(true));
        }

        assertThat(circuitBreaker.getState()).isEqualTo(CircuitBreaker.State.OPEN);
        assertThat(transitions).containsExactly(
                CircuitBreaker.StateTransition.CLOSED_TO_OPEN,
                CircuitBreaker.StateTransition.OPEN_TO_HALF_OPEN,
                CircuitBreaker.StateTransition.HALF_OPEN_TO_OPEN
        );
    }
}
