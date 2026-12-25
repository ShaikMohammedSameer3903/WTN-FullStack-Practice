package com.wipro.day05.service;

import com.wipro.day05.dto.StudentRequest;
import com.wipro.day05.entity.Student;
import com.wipro.day05.exception.DuplicateStudentException;
import com.wipro.day05.exception.StudentNotFoundException;
import com.wipro.day05.repository.StudentRepository;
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

    @InjectMocks
    private StudentService studentService;

    private Student sampleStudent;
    private StudentRequest sampleRequest;

    @BeforeEach
    void setUp() {
        sampleStudent = new Student(1L, "Aarav Sharma", "CSE", "aarav@wipro.edu", 92);
        sampleRequest = new StudentRequest("Aarav Sharma", "CSE", "aarav@wipro.edu", 92);
    }

    @Test
    void createStudent_Success() {
        when(studentRepository.existsByEmailIgnoreCase("aarav@wipro.edu")).thenReturn(false);
        when(studentRepository.save(any(Student.class))).thenReturn(sampleStudent);

        Student created = studentService.createStudent(sampleRequest);

        assertNotNull(created);
        assertEquals(1L, created.getStudentId());
        assertEquals("Aarav Sharma", created.getStudentName());
        verify(studentRepository, times(1)).existsByEmailIgnoreCase("aarav@wipro.edu");
        verify(studentRepository, times(1)).save(any(Student.class));
    }

    @Test
    void createStudent_DuplicateEmail_ThrowsException() {
        when(studentRepository.existsByEmailIgnoreCase("aarav@wipro.edu")).thenReturn(true);

        assertThrows(DuplicateStudentException.class, () -> studentService.createStudent(sampleRequest));
        verify(studentRepository, never()).save(any(Student.class));
    }

    @Test
    void retrieveStudentById_Success() {
        when(studentRepository.findById(1L)).thenReturn(Optional.of(sampleStudent));

        Student found = studentService.getStudentById(1L);

        assertEquals("CSE", found.getDepartment());
        assertEquals(92, found.getMarks());
        verify(studentRepository).findById(1L);
    }

    @Test
    void retrieveAllStudents_ReturnsList() {
        when(studentRepository.findAll()).thenReturn(List.of(sampleStudent));

        List<Student> students = studentService.getAllStudents();

        assertEquals(1, students.size());
        verify(studentRepository).findAll();
    }

    @Test
    void retrieveStudentById_NotFound_ThrowsStudentNotFoundException() {
        when(studentRepository.findById(99L)).thenReturn(Optional.empty());

        assertThrows(StudentNotFoundException.class, () -> studentService.getStudentById(99L));
        verify(studentRepository).findById(99L);
    }

    @Test
    void deleteStudent_Success() {
        when(studentRepository.existsById(1L)).thenReturn(true);

        studentService.deleteStudent(1L);

        verify(studentRepository).existsById(1L);
        verify(studentRepository).deleteById(1L);
    }

    @Test
    void deleteStudent_NotFound_ThrowsStudentNotFoundException() {
        when(studentRepository.existsById(99L)).thenReturn(false);

        assertThrows(StudentNotFoundException.class, () -> studentService.deleteStudent(99L));
        verify(studentRepository, never()).deleteById(anyLong());
    }
}
