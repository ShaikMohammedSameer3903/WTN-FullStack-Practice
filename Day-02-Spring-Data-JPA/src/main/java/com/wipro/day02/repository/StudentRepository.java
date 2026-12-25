package com.wipro.day02.repository;

import com.wipro.day02.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface StudentRepository extends JpaRepository<Student, Long> {

    List<Student> findByDepartment(String department);

    List<Student> findByStudentName(String studentName);

    List<Student> findByStudentNameContainingIgnoreCase(String studentName);

    List<Student> findByMarksGreaterThan(Integer marks);

    Optional<Student> findByEmail(String email);
}
