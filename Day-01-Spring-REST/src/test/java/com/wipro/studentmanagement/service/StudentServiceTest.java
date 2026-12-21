package com.wipro.studentmanagement.service;

import com.wipro.studentmanagement.dto.StudentRequest;
import com.wipro.studentmanagement.dto.StudentResponse;
import com.wipro.studentmanagement.dto.StudentStatsResponse;
import com.wipro.studentmanagement.entity.Student;
import com.wipro.studentmanagement.exception.DuplicateStudentException;
import com.wipro.studentmanagement.exception.StudentNotFoundException;
import com.wipro.studentmanagement.mapper.StudentMapper;
import com.wipro.studentmanagement.repository.StudentRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class StudentServiceTest {

    @Mock
    private StudentRepository studentRepository;

    @Mock
    private StudentMapper studentMapper;

    @InjectMocks
    private StudentService studentService;

    private Student student;
    private StudentRequest request;
    private StudentResponse response;

    @BeforeEach
    void setUp() {
        student = new Student(1L, "Aarav Sharma", "CSE", "aarav@wipro.edu", 90);
        request = new StudentRequest("Aarav Sharma", "CSE", "aarav@wipro.edu", 90);
        response = new StudentResponse(1L, "Aarav Sharma", "CSE", "aarav@wipro.edu", 90);
    }

    @Test
    void createStudent_Success() {
        when(studentRepository.existsByEmail("aarav@wipro.edu")).thenReturn(false);
        when(studentMapper.toEntity(request)).thenReturn(student);
        when(studentRepository.save(student)).thenReturn(student);
        when(studentMapper.toResponse(student)).thenReturn(response);

        StudentResponse result = studentService.createStudent(request);

        assertNotNull(result);
        assertEquals("Aarav Sharma", result.getStudentName());
        verify(studentRepository).save(student);
    }

    @Test
    void createStudent_DuplicateEmail_ThrowsException() {
        when(studentRepository.existsByEmail("aarav@wipro.edu")).thenReturn(true);

        assertThrows(DuplicateStudentException.class, () -> studentService.createStudent(request));
        verify(studentRepository, never()).save(any());
    }

    @Test
    void getAllStudents_InvalidPagination_ThrowsIllegalArgumentException() {
        assertThrows(IllegalArgumentException.class,
                () -> studentService.getAllStudents(-1, 10, "studentId", "asc"));
        assertThrows(IllegalArgumentException.class,
                () -> studentService.getAllStudents(0, 0, "studentId", "asc"));
    }

    @Test
    void getAllStudents_InvalidSortField_ThrowsIllegalArgumentException() {
        assertThrows(IllegalArgumentException.class,
                () -> studentService.getAllStudents(0, 10, "unknownField", "asc"));
    }

    @Test
    void getStudentStats_ReturnsAggregatedStats() {
        when(studentRepository.count()).thenReturn(3L);
        when(studentRepository.findAverageMarks()).thenReturn(85.666);
        when(studentRepository.countStudentsByDepartment()).thenReturn(List.of(
                new Object[]{"CSE", 2L},
                new Object[]{"ECE", 1L}
        ));

        StudentStatsResponse stats = studentService.getStudentStats();

        assertEquals(3L, stats.getTotalStudents());
        assertEquals(85.7, stats.getAverageMarks());
        assertEquals(2L, stats.getDepartmentCounts().get("CSE"));
        assertEquals(1L, stats.getDepartmentCounts().get("ECE"));
    }

    @Test
    void getStudentStats_EmptyRepository_ReturnsZeros() {
        when(studentRepository.count()).thenReturn(0L);
        when(studentRepository.countStudentsByDepartment()).thenReturn(List.of());

        StudentStatsResponse stats = studentService.getStudentStats();

        assertEquals(0L, stats.getTotalStudents());
        assertEquals(0.0, stats.getAverageMarks());
        assertTrue(stats.getDepartmentCounts().isEmpty());
    }

    @Test
    void getStudentById_Success() {
        when(studentRepository.findById(1L)).thenReturn(Optional.of(student));
        when(studentMapper.toResponse(student)).thenReturn(response);

        StudentResponse result = studentService.getStudentById(1L);

        assertEquals(1L, result.getStudentId());
        assertEquals("CSE", result.getDepartment());
    }

    @Test
    void getStudentById_NotFound_ThrowsException() {
        when(studentRepository.findById(99L)).thenReturn(Optional.empty());

        assertThrows(StudentNotFoundException.class, () -> studentService.getStudentById(99L));
    }

    @Test
    void updateStudent_Success() {
        when(studentRepository.findById(1L)).thenReturn(Optional.of(student));
        when(studentRepository.save(student)).thenReturn(student);
        when(studentMapper.toResponse(student)).thenReturn(response);

        StudentResponse result = studentService.updateStudent(1L, request);

        assertNotNull(result);
        verify(studentMapper).updateEntity(student, request);
        verify(studentRepository).save(student);
    }

    @Test
    void deleteStudent_Success() {
        when(studentRepository.existsById(1L)).thenReturn(true);

        studentService.deleteStudent(1L);

        verify(studentRepository).deleteById(1L);
    }

    @Test
    void deleteStudent_NotFound_ThrowsException() {
        when(studentRepository.existsById(99L)).thenReturn(false);

        assertThrows(StudentNotFoundException.class, () -> studentService.deleteStudent(99L));
        verify(studentRepository, never()).deleteById(any());
    }

    @Test
    void studentMapper_EightSemesters_ComputesSgpasAndTotalCgpa() {
        StudentMapper realMapper = new StudentMapper();
        StudentRequest eightSemRequest = new StudentRequest("Aarav Sharma", "CSE", "aarav@wipro.edu", 90);
        eightSemRequest.setSemesterMarks(List.of(80, 85, 88, 90, 92, 91, 94, 96));

        Student entity = realMapper.toEntity(eightSemRequest);
        StudentResponse mapped = realMapper.toResponse(entity);

        assertEquals(8, mapped.getSemesterMarks().size());
        assertEquals(8, mapped.getSemesterSgpas().size());
        assertEquals(8.95, mapped.getTotalCgpa());
    }
}
