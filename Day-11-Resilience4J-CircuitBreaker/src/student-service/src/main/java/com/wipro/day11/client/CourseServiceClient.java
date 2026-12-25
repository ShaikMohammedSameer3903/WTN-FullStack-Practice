package com.wipro.day11.client;

import com.wipro.day11.dto.CourseDto;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClientException;
import org.springframework.web.client.RestTemplate;

import java.util.Arrays;
import java.util.List;
import java.util.Map;
import java.util.concurrent.atomic.AtomicReference;

@Component
public class CourseServiceClient {

    public enum SimulationMode {
        EXTERNAL,
        HEALTHY,
        FAIL
    }

    private static final Map<String, List<CourseDto>> SIMULATED_COURSES = Map.of(
            "CSE", List.of(
                    new CourseDto(101L, "CS-301", "Distributed Systems", 4),
                    new CourseDto(102L, "CS-302", "Cloud Microservices", 3)
            ),
            "ECE", List.of(
                    new CourseDto(201L, "EC-301", "Embedded Systems", 4),
                    new CourseDto(202L, "EC-302", "VLSI Design", 3)
            ),
            "IT", List.of(
                    new CourseDto(301L, "IT-301", "Enterprise Web Architecture", 4),
                    new CourseDto(302L, "IT-302", "Data Engineering", 3)
            )
    );

    private final RestTemplate restTemplate;
    private final String courseServiceUrl;
    private final AtomicReference<SimulationMode> simulationMode;

    public CourseServiceClient(
            RestTemplate restTemplate,
            @Value("${course-service.url:http://localhost:8082}") String courseServiceUrl,
            @Value("${course-service.simulation-mode:EXTERNAL}") SimulationMode simulationMode) {
        this.restTemplate = restTemplate;
        this.courseServiceUrl = courseServiceUrl;
        this.simulationMode = new AtomicReference<>(simulationMode);
    }

    public SimulationMode getSimulationMode() {
        return simulationMode.get();
    }

    public void setSimulationMode(SimulationMode mode) {
        this.simulationMode.set(mode);
    }

    public List<CourseDto> getCoursesByDepartment(String department) {
        SimulationMode mode = simulationMode.get();
        if (mode == SimulationMode.FAIL) {
            throw new RestClientException("Simulated Course Service failure for department: " + department);
        }
        if (mode == SimulationMode.HEALTHY) {
            return SIMULATED_COURSES.getOrDefault(
                    department.toUpperCase(),
                    List.of(new CourseDto(999L, "GEN-101", "Software Engineering Core", 3))
            );
        }

        String url = courseServiceUrl + "/api/courses/department/" + department;
        CourseDto[] courses = restTemplate.getForObject(url, CourseDto[].class);
        return courses == null ? List.of() : Arrays.asList(courses);
    }
}
