package com.wipro.capstone.student.client;

import com.wipro.capstone.student.dto.CourseSummaryDto;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestHeader;

import java.util.List;

@FeignClient(name = "COURSE-SERVICE")
public interface CourseClient {

    @GetMapping("/api/courses/department/{department}")
    List<CourseSummaryDto> getCoursesByDepartment(
            @PathVariable("department") String department,
            @RequestHeader("Authorization") String authorizationHeader);
}
