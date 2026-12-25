package com.wipro.capstone.marks.repository;

import com.wipro.capstone.marks.entity.MarkRecord;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface MarkRecordRepository extends JpaRepository<MarkRecord, Long> {
    List<MarkRecord> findByStudentId(Long studentId);
    List<MarkRecord> findByCourseId(Long courseId);
}
