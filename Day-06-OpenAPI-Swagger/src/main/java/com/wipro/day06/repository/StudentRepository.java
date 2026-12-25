package com.wipro.day06.repository;

import com.wipro.day06.entity.Student;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface StudentRepository extends JpaRepository<Student, Long> {
    boolean existsByEmailIgnoreCase(String email);

    Page<Student> findByDepartmentIgnoreCase(String department, Pageable pageable);

    List<Student> findByStudentNameContainingIgnoreCase(String name);
}
