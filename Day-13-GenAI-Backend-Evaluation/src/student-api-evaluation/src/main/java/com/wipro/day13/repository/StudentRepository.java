package com.wipro.day13.repository;

import com.wipro.day13.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;
import java.util.Optional;

public interface StudentRepository extends JpaRepository<Student, Long> {

    Optional<Student> findByRollNumber(String rollNumber);

    boolean existsByRollNumber(String rollNumber);

    boolean existsByEmail(String email);

    List<Student> findByDepartmentIgnoreCaseOrderByMarksDesc(String department);

    List<Student> findByMarksGreaterThanEqualOrderByMarksDesc(Integer minMarks);

    @Query(
            value = """
                    SELECT department,
                           COUNT(*) AS student_count,
                           ROUND(AVG(marks), 2) AS avg_marks
                    FROM students
                    GROUP BY department
                    ORDER BY department ASC
                    """,
            nativeQuery = true
    )
    List<Object[]> fetchDepartmentSummaryNative();
}
