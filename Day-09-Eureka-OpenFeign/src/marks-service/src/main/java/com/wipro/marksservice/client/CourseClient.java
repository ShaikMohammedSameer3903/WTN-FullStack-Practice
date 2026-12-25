package com.wipro.marksservice.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

/**
 * Declarative OpenFeign client for Course Service resolved via Eureka + Spring Cloud LoadBalancer.
 */
@FeignClient(name = "course-service")
public interface CourseClient {

    @GetMapping("/api/courses/{id}")
    CourseSummary getCourseById(@PathVariable("id") Long id);
}
