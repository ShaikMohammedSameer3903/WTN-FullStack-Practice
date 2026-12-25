package com.wipro.day03.repository;

import com.wipro.day03.entity.Student;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface StudentRepository extends JpaRepository<Student, Long> {

    Page<Student> findByDepartmentIgnoreCase(String department, Pageable pageable);

    @Query("SELECT s FROM Student s WHERE s.marks >= :minMarks ORDER BY s.marks DESC")
    List<Student> findTopPerformers(@Param("minMarks") Integer minMarks);

    @Query("SELECT s FROM Student s JOIN s.address a WHERE LOWER(a.city) = LOWER(:city)")
    List<Student> findStudentsByCity(@Param("city") String city);

    @Query("SELECT s FROM Student s JOIN s.courses c WHERE UPPER(c.courseCode) = UPPER(:courseCode)")
    List<Student> findStudentsByCourseCode(@Param("courseCode") String courseCode);

    @Query("SELECT s FROM Student s WHERE LOWER(s.studentName) LIKE LOWER(CONCAT('%', :keyword, '%'))")
    Page<Student> searchByNamePaginated(@Param("keyword") String keyword, Pageable pageable);

    @Query("SELECT s.department, AVG(s.marks), COUNT(s) FROM Student s GROUP BY s.department ORDER BY AVG(s.marks) DESC")
    List<Object[]> findDepartmentMarksSummary();
}
