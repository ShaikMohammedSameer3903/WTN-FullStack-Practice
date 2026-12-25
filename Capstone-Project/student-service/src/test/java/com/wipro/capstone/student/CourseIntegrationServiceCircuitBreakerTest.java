package com.wipro.capstone.student;

import com.wipro.capstone.student.client.CourseClient;
import com.wipro.capstone.student.service.CourseIntegrationService;
import io.github.resilience4j.circuitbreaker.CircuitBreaker;
import io.github.resilience4j.circuitbreaker.CircuitBreakerRegistry;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.test.context.ActiveProfiles;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.when;

@SpringBootTest
@ActiveProfiles("test")
class CourseIntegrationServiceCircuitBreakerTest {

    @Autowired
    private CourseIntegrationService courseIntegrationService;

    @Autowired
    private CircuitBreakerRegistry circuitBreakerRegistry;

    @MockBean
    private CourseClient courseClient;

    @BeforeEach
    void resetCircuitBreaker() {
        circuitBreakerRegistry.circuitBreaker("courseService").reset();
    }

    @Test
    void opensCircuitAndReturnsFallbackWhenCourseServiceFails() {
        when(courseClient.getCoursesByDepartment(anyString(), anyString()))
                .thenThrow(new RuntimeException("course-service unavailable"));

        CircuitBreaker cb = circuitBreakerRegistry.circuitBreaker("courseService");
        assertThat(cb.getState()).isEqualTo(CircuitBreaker.State.CLOSED);

        // minimumNumberOfCalls in application-test.yml is 2 with 50% threshold
        var first = courseIntegrationService.fetchDepartmentCourses("CSE", "Bearer test");
        var second = courseIntegrationService.fetchDepartmentCourses("CSE", "Bearer test");

        assertThat(first.fallbackUsed()).isTrue();
        assertThat(first.courses()).isEmpty();
        assertThat(second.fallbackUsed()).isTrue();
        assertThat(cb.getState()).isEqualTo(CircuitBreaker.State.OPEN);
    }
}
