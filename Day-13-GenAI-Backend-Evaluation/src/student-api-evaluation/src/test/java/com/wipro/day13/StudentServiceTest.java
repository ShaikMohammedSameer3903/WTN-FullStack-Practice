package com.wipro.day13;

import com.wipro.day13.dto.StudentRequest;
import com.wipro.day13.dto.StudentResponse;
import com.wipro.day13.entity.Student;
import com.wipro.day13.exception.DuplicateStudentException;
import com.wipro.day13.exception.ResourceNotFoundException;
import com.wipro.day13.repository.StudentRepository;
import com.wipro.day13.service.StudentService;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class StudentServiceTest {

    @Mock
    private StudentRepository studentRepository;

    @InjectMocks
    private StudentService studentService;

    @Test
    void createStudent_ValidRequest_NormalizesAndSaves() {
        StudentRequest request = new StudentRequest(
                "WTN-1301",
                "  Aarav Sharma  ",
                "CSE",
                "Aarav.Sharma@WIPRO.COM",
                91
        );
        when(studentRepository.existsByRollNumber("WTN-1301")).thenReturn(false);
        when(studentRepository.existsByEmail("Aarav.Sharma@WIPRO.COM")).thenReturn(false);
        when(studentRepository.save(any(Student.class))).thenAnswer(invocation -> invocation.getArgument(0));

        StudentResponse response = studentService.createStudent(request);

        assertThat(response.studentName()).isEqualTo("Aarav Sharma");
        assertThat(response.email()).isEqualTo("aarav.sharma@wipro.com");
        assertThat(response.marks()).isEqualTo(91);
    }

    @Test
    void createStudent_DuplicateRollNumber_ThrowsConflictException() {
        StudentRequest request = new StudentRequest("WTN-1301", "Aarav", "CSE", "a@wipro.com", 85);
        when(studentRepository.existsByRollNumber("WTN-1301")).thenReturn(true);

        assertThatThrownBy(() -> studentService.createStudent(request))
                .isInstanceOf(DuplicateStudentException.class)
                .hasMessageContaining("WTN-1301");
    }

    @Test
    void getStudentById_MissingId_ThrowsResourceNotFoundException() {
        when(studentRepository.findById(999L)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> studentService.getStudentById(999L))
                .isInstanceOf(ResourceNotFoundException.class)
                .hasMessageContaining("999");
    }

    @Test
    void deleteStudent_ExistingStudent_DeletesEntity() {
        Student existing = new Student("WTN-1302", "Diya", "ECE", "diya@wipro.com", 88);
        when(studentRepository.findById(1L)).thenReturn(Optional.of(existing));

        studentService.deleteStudent(1L);

        verify(studentRepository).delete(existing);
    }
}
