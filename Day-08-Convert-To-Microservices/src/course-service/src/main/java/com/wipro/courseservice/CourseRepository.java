package com.wipro.courseservice;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CourseRepository extends JpaRepository<Course, Long> {

    boolean existsByCodeIgnoreCase(String code);

    List<Course> findByDepartmentIgnoreCase(String department);
}
