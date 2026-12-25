package com.wipro.capstone.marks.dto;

import com.wipro.capstone.marks.entity.MarkRecord;
import java.time.LocalDateTime;

public record MarkResponse(
        Long markId,
        Long studentId,
        String studentName,
        Long courseId,
        String courseCode,
        String examType,
        Integer marksObtained,
        Integer maxMarks,
        String grade,
        String remarks,
        LocalDateTime updatedAt
) {
    public static MarkResponse from(MarkRecord m) {
        return new MarkResponse(
                m.getMarkId(),
                m.getStudentId(),
                m.getStudentName(),
                m.getCourseId(),
                m.getCourseCode(),
                m.getExamType(),
                m.getMarksObtained(),
                m.getMaxMarks(),
                m.getGrade(),
                m.getRemarks(),
                m.getUpdatedAt()
        );
    }
}
