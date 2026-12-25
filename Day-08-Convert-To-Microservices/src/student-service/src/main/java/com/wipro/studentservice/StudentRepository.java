package com.wipro.studentservice;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface StudentRepository extends JpaRepository<Student, Long> {

    boolean existsByEmailIgnoreCase(String email);

    List<Student> findByDepartmentIgnoreCase(String department);
}
