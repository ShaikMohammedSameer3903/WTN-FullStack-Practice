package com.wipro.marksservice.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

import java.util.Map;

/**
 * Declarative OpenFeign client resolved via Eureka + Spring Cloud LoadBalancer.
 */
@FeignClient(name = "student-service")
public interface StudentClient {

    @GetMapping("/api/students/{id}")
    StudentSummary getStudentById(@PathVariable("id") Long id);

    @GetMapping("/api/students/instance-info")
    Map<String, String> getInstanceInfo();
}
