package com.wipro.capstone.marks;

import com.wipro.capstone.marks.dto.MarkRequest;
import com.wipro.capstone.marks.dto.MarkResponse;
import com.wipro.capstone.marks.dto.StudentMarksSummaryResponse;
import com.wipro.capstone.marks.entity.MarkRecord;
import com.wipro.capstone.marks.exception.MarkNotFoundException;
import com.wipro.capstone.marks.repository.MarkRecordRepository;
import com.wipro.capstone.marks.service.MarksService;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class MarksServiceTest {

    @Mock
    private MarkRecordRepository markRecordRepository;

    @InjectMocks
    private MarksService marksService;

    @Test
    void createMark_computesGradeCorrectly() {
        MarkRecord saved = new MarkRecord();
        saved.setMarkId(1L);
        saved.setStudentId(1L);
        saved.setStudentName("Aarav Verma");
        saved.setCourseId(1L);
        saved.setCourseCode("CS301");
        saved.setExamType("FINAL");
        saved.setMarksObtained(92);
        saved.setMaxMarks(100);
        saved.setGrade("A+");

        when(markRecordRepository.save(any(MarkRecord.class))).thenReturn(saved);

        MarkRequest req = new MarkRequest(1L, "Aarav Verma", 1L, "cs301", "FINAL", 92, 100, "Excellent");
        MarkResponse response = marksService.createMark(req);

        assertThat(response.grade()).isEqualTo("A+");
        assertThat(response.courseCode()).isEqualTo("CS301");
    }

    @Test
    void createMark_rejectsObtainedGreaterThanMax() {
        MarkRequest req = new MarkRequest(1L, "Aarav", 1L, "CS301", "MIDTERM", 80, 50, null);

        assertThatThrownBy(() -> marksService.createMark(req))
                .isInstanceOf(IllegalArgumentException.class)
                .hasMessageContaining("exceed max marks");
    }

    @Test
    void getStudentSummary_calculatesPassFailAndPercentage() {
        MarkRecord m1 = new MarkRecord();
        m1.setMarksObtained(85);
        m1.setMaxMarks(100);
        MarkRecord m2 = new MarkRecord();
        m2.setMarksObtained(75);
        m2.setMaxMarks(100);

        when(markRecordRepository.findByStudentId(1L)).thenReturn(List.of(m1, m2));

        StudentMarksSummaryResponse summary = marksService.getStudentSummary(1L);
        assertThat(summary.percentage()).isEqualTo(80.0);
        assertThat(summary.overallGrade()).isEqualTo("A");
        assertThat(summary.status()).isEqualTo("PASS");
    }

    @Test
    void updateMark_missingIdThrowsNotFound() {
        when(markRecordRepository.findById(99L)).thenReturn(Optional.empty());
        MarkRequest req = new MarkRequest(1L, "Aarav", 1L, "CS301", "FINAL", 70, 100, null);

        assertThatThrownBy(() -> marksService.updateMark(99L, req))
                .isInstanceOf(MarkNotFoundException.class);
    }
}
