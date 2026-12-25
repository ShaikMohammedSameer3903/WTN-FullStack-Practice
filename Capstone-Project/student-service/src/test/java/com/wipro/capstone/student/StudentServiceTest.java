package com.wipro.capstone.student;

import com.wipro.capstone.student.dto.StudentRequest;
import com.wipro.capstone.student.dto.StudentResponse;
import com.wipro.capstone.student.dto.StudentStatsResponse;
import com.wipro.capstone.student.entity.Student;
import com.wipro.capstone.student.event.StudentEventProducer;
import com.wipro.capstone.student.event.StudentRegistrationEvent;
import com.wipro.capstone.student.exception.DuplicateStudentException;
import com.wipro.capstone.student.exception.StudentNotFoundException;
import com.wipro.capstone.student.repository.StudentRepository;
import com.wipro.capstone.student.service.CourseIntegrationService;
import com.wipro.capstone.student.service.StudentService;
import org.junit.jupiter.api.BeforeEach;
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
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class StudentServiceTest {

    @Mock
    private StudentRepository studentRepository;

    @Mock
    private StudentEventProducer studentEventProducer;

    @Mock
    private CourseIntegrationService courseIntegrationService;

    @InjectMocks
    private StudentService studentService;

    private Student sampleStudent;

    @BeforeEach
    void setUp() {
        sampleStudent = new Student();
        sampleStudent.setStudentId(1L);
        sampleStudent.setRollNumber("WTN2026CSE001");
        sampleStudent.setStudentName("Aarav Verma");
        sampleStudent.setDepartment("CSE");
        sampleStudent.setEmail("aarav.verma@wipro.edu");
        sampleStudent.setMarks(88);
    }

    @Test
    void createStudent_savesAndPublishesKafkaEvent() {
        StudentRequest req = new StudentRequest(
                "wtn2026cse001", "Aarav Verma", "cse", "Aarav.Verma@wipro.edu", 88, "9876543210");
        when(studentRepository.existsByEmailIgnoreCase("aarav.verma@wipro.edu")).thenReturn(false);
        when(studentRepository.existsByRollNumberIgnoreCase("WTN2026CSE001")).thenReturn(false);
        when(studentRepository.save(any(Student.class))).thenReturn(sampleStudent);

        StudentResponse res = studentService.createStudent(req);

        assertThat(res.rollNumber()).isEqualTo("WTN2026CSE001");
        assertThat(res.marks()).isEqualTo(88);
        verify(studentEventProducer, times(1)).publishStudentRegistered(any(StudentRegistrationEvent.class));
    }

    @Test
    void createStudent_duplicateEmailThrowsConflict() {
        StudentRequest req = new StudentRequest(
                "WTN2026CSE002", "Another", "CSE", "aarav.verma@wipro.edu", 75, null);
        when(studentRepository.existsByEmailIgnoreCase("aarav.verma@wipro.edu")).thenReturn(true);

        assertThatThrownBy(() -> studentService.createStudent(req))
                .isInstanceOf(DuplicateStudentException.class);
        verify(studentEventProducer, never()).publishStudentRegistered(any());
    }

    @Test
    void getStudentById_missingThrowsNotFound() {
        when(studentRepository.findById(404L)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> studentService.getStudentById(404L))
                .isInstanceOf(StudentNotFoundException.class);
    }

    @Test
    void getStats_calculatesAggregates() {
        when(studentRepository.count()).thenReturn(2L);
        when(studentRepository.findAverageMarks()).thenReturn(85.5);
        when(studentRepository.countPassedStudents()).thenReturn(2L);
        when(studentRepository.countStudentsByDepartment()).thenReturn(List.<Object[]>of(new Object[]{"CSE", 2L}));

        StudentStatsResponse stats = studentService.getStats();
        assertThat(stats.totalStudents()).isEqualTo(2L);
        assertThat(stats.averageMarks()).isEqualTo(85.5);
        assertThat(stats.departmentCounts()).containsEntry("CSE", 2L);
    }
}
