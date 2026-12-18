package com.wipro.studentmanagement.repository;

import com.wipro.studentmanagement.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface StudentRepository extends JpaRepository<Student, Long> {

    boolean existsByEmail(String email);

    List<Student> findByDepartment(String department);

    List<Student> findByStudentNameContainingIgnoreCase(String name);

    List<Student> findByMarksGreaterThan(Integer marks);
}
