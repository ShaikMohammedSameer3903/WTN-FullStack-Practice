package com.wipro.capstone.student.repository;

import com.wipro.capstone.student.entity.Student;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface StudentRepository extends JpaRepository<Student, Long> {

    boolean existsByEmailIgnoreCase(String email);

    boolean existsByRollNumberIgnoreCase(String rollNumber);

    Page<Student> findByDepartmentIgnoreCase(String department, Pageable pageable);

    Page<Student> findByStudentNameContainingIgnoreCaseOrRollNumberContainingIgnoreCase(
            String studentName, String rollNumber, Pageable pageable);

    List<Student> findByMarksGreaterThanEqual(Integer marks);

    @Query("SELECT AVG(s.marks) FROM Student s")
    Double findAverageMarks();

    @Query("SELECT COUNT(s) FROM Student s WHERE s.marks >= 40")
    long countPassedStudents();

    @Query("SELECT s.department, COUNT(s) FROM Student s GROUP BY s.department")
    List<Object[]> countStudentsByDepartment();
}
