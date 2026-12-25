package com.wipro.capstone.course.repository;

import com.wipro.capstone.course.entity.Course;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface CourseRepository extends JpaRepository<Course, Long> {

    boolean existsByCourseCodeIgnoreCase(String courseCode);

    Optional<Course> findByCourseCodeIgnoreCase(String courseCode);

    List<Course> findByDepartmentIgnoreCase(String department);

    List<Course> findByCourseNameContainingIgnoreCaseOrCourseCodeContainingIgnoreCase(
            String courseName, String courseCode);
}
