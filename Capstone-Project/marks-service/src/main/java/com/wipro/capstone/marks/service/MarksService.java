package com.wipro.capstone.marks.service;

import com.wipro.capstone.marks.dto.MarkRequest;
import com.wipro.capstone.marks.dto.MarkResponse;
import com.wipro.capstone.marks.dto.StudentMarksSummaryResponse;
import com.wipro.capstone.marks.entity.MarkRecord;
import com.wipro.capstone.marks.exception.MarkNotFoundException;
import com.wipro.capstone.marks.repository.MarkRecordRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class MarksService {

    private final MarkRecordRepository markRecordRepository;

    public MarksService(MarkRecordRepository markRecordRepository) {
        this.markRecordRepository = markRecordRepository;
    }

    @Transactional(readOnly = true)
    public List<MarkResponse> getMarks(Long studentId, Long courseId) {
        List<MarkRecord> records;
        if (studentId != null) {
            records = markRecordRepository.findByStudentId(studentId);
        } else if (courseId != null) {
            records = markRecordRepository.findByCourseId(courseId);
        } else {
            records = markRecordRepository.findAll();
        }
        return records.stream().map(MarkResponse::from).toList();
    }

    @Transactional(readOnly = true)
    public List<MarkResponse> getMarksByStudent(Long studentId) {
        return markRecordRepository.findByStudentId(studentId)
                .stream()
                .map(MarkResponse::from)
                .toList();
    }

    @Transactional(readOnly = true)
    public StudentMarksSummaryResponse getStudentSummary(Long studentId) {
        List<MarkRecord> records = markRecordRepository.findByStudentId(studentId);
        int obtained = records.stream().mapToInt(MarkRecord::getMarksObtained).sum();
        int maxTotal = records.stream().mapToInt(MarkRecord::getMaxMarks).sum();
        double percentage = maxTotal > 0 ? Math.round((obtained * 10000.0) / maxTotal) / 100.0 : 0.0;
        String grade = computeGrade(percentage);
        String status = (records.isEmpty() || percentage < 40.0) ? "FAIL" : "PASS";
        return new StudentMarksSummaryResponse(
                studentId, records.size(), obtained, maxTotal, percentage, grade, status);
    }

    @Transactional
    public MarkResponse createMark(MarkRequest request) {
        validateMarksBounds(request);
        MarkRecord record = new MarkRecord();
        applyRequest(record, request);
        return MarkResponse.from(markRecordRepository.save(record));
    }

    @Transactional
    public MarkResponse updateMark(Long id, MarkRequest request) {
        validateMarksBounds(request);
        MarkRecord existing = markRecordRepository.findById(id)
                .orElseThrow(() -> new MarkNotFoundException("Mark record not found with id: " + id));
        applyRequest(existing, request);
        return MarkResponse.from(markRecordRepository.save(existing));
    }

    @Transactional
    public void deleteMark(Long id) {
        if (!markRecordRepository.existsById(id)) {
            throw new MarkNotFoundException("Mark record not found with id: " + id);
        }
        markRecordRepository.deleteById(id);
    }

    private void validateMarksBounds(MarkRequest request) {
        if (request.marksObtained() > request.maxMarks()) {
            throw new IllegalArgumentException("Marks obtained cannot exceed max marks");
        }
    }

    private void applyRequest(MarkRecord record, MarkRequest request) {
        double pct = (request.marksObtained() * 100.0) / request.maxMarks();
        record.setStudentId(request.studentId());
        record.setStudentName(request.studentName().trim());
        record.setCourseId(request.courseId());
        record.setCourseCode(request.courseCode().trim().toUpperCase());
        record.setExamType(request.examType().trim().toUpperCase());
        record.setMarksObtained(request.marksObtained());
        record.setMaxMarks(request.maxMarks());
        record.setGrade(computeGrade(pct));
        record.setRemarks(request.remarks() != null ? request.remarks().trim() : null);
    }

    public static String computeGrade(double percentage) {
        if (percentage >= 90.0) return "A+";
        if (percentage >= 80.0) return "A";
        if (percentage >= 70.0) return "B";
        if (percentage >= 60.0) return "C";
        if (percentage >= 40.0) return "D";
        return "F";
    }
}
