package com.wipro.day04.service;

import com.wipro.day04.dto.StudentRequest;
import com.wipro.day04.entity.Student;
import com.wipro.day04.exception.DuplicateStudentException;
import com.wipro.day04.exception.InvalidMarksException;
import com.wipro.day04.exception.StudentNotFoundException;
import com.wipro.day04.repository.StudentRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class StudentServiceExceptionTest {

    @Mock
    private StudentRepository studentRepository;

    @InjectMocks
    private StudentService studentService;

    @Test
    void getStudentById_NotFound_ThrowsStudentNotFoundException() {
        when(studentRepository.findById(99L)).thenReturn(Optional.empty());

        StudentNotFoundException ex = assertThrows(
                StudentNotFoundException.class,
                () -> studentService.getStudentById(99L)
        );
        assertTrue(ex.getMessage().contains("99"));
    }

    @Test
    void createStudent_DuplicateEmail_ThrowsDuplicateStudentException() {
        StudentRequest request = new StudentRequest("Aarav", "CSE", "aarav@wipro.edu", 90);
        when(studentRepository.existsByEmailIgnoreCase("aarav@wipro.edu")).thenReturn(true);

        assertThrows(DuplicateStudentException.class, () -> studentService.createStudent(request));
        verify(studentRepository, never()).save(any());
    }

    @Test
    void updateMarks_OutOfRange_ThrowsInvalidMarksException() {
        assertThrows(InvalidMarksException.class, () -> studentService.updateMarks(1L, 105));
        assertThrows(InvalidMarksException.class, () -> studentService.updateMarks(1L, -5));
        verify(studentRepository, never()).save(any());
    }

    @Test
    void updateMarks_ValidRange_UpdatesStudent() {
        Student existing = new Student(1L, "Aarav", "CSE", "aarav@wipro.edu", 80);
        when(studentRepository.findById(1L)).thenReturn(Optional.of(existing));
        when(studentRepository.save(existing)).thenReturn(existing);

        Student updated = studentService.updateMarks(1L, 95);
        assertEquals(95, updated.getMarks());
    }
}
