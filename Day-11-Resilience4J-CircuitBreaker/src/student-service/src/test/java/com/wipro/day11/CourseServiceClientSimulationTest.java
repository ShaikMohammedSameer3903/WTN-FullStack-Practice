package com.wipro.day11;

import com.wipro.day11.client.CourseServiceClient;
import com.wipro.day11.dto.CourseDto;
import org.junit.jupiter.api.Test;
import org.springframework.web.client.RestClientException;
import org.springframework.web.client.RestTemplate;

import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

class CourseServiceClientSimulationTest {

    @Test
    void simulationModes_HealthyAndFail_BehaveAsConfigured() {
        CourseServiceClient client = new CourseServiceClient(
                new RestTemplate(),
                "http://localhost:8082",
                CourseServiceClient.SimulationMode.HEALTHY
        );

        List<CourseDto> cseCourses = client.getCoursesByDepartment("CSE");
        assertThat(cseCourses).extracting(CourseDto::code).containsExactly("CS-301", "CS-302");

        client.setSimulationMode(CourseServiceClient.SimulationMode.FAIL);
        assertThatThrownBy(() -> client.getCoursesByDepartment("CSE"))
                .isInstanceOf(RestClientException.class)
                .hasMessageContaining("Simulated Course Service failure");
    }
}
