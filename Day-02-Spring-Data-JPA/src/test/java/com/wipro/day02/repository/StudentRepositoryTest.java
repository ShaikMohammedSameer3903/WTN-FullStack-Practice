package com.wipro.day02.repository;

import com.wipro.day02.entity.Student;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;

@DataJpaTest
class StudentRepositoryTest {

    @Autowired
    private StudentRepository studentRepository;

    private Student aarav;
    private Student priya;
    private Student rohan;

    @BeforeEach
    void setUp() {
        studentRepository.deleteAll();
        aarav = studentRepository.save(new Student("Aarav Sharma", "CSE", "aarav@wipro.edu", 92));
        priya = studentRepository.save(new Student("Priya Nair", "ECE", "priya@wipro.edu", 88));
        rohan = studentRepository.save(new Student("Rohan Verma", "CSE", "rohan@wipro.edu", 74));
    }

    @Test
    void saveAndFindById_PersistsAndRetrievesStudent() {
        Student saved = studentRepository.save(new Student("Sneha Reddy", "IT", "sneha@wipro.edu", 95));
        assertNotNull(saved.getStudentId());

        Optional<Student> found = studentRepository.findById(saved.getStudentId());
        assertTrue(found.isPresent());
        assertEquals("Sneha Reddy", found.get().getStudentName());
        assertEquals(95, found.get().getMarks());
    }

    @Test
    void findAll_ReturnsAllStudents() {
        List<Student> students = studentRepository.findAll();
        assertEquals(3, students.size());
    }

    @Test
    void deleteById_RemovesStudent() {
        Long id = rohan.getStudentId();
        studentRepository.deleteById(id);

        assertFalse(studentRepository.findById(id).isPresent());
        assertEquals(2, studentRepository.findAll().size());
    }

    @Test
    void findByDepartment_ReturnsMatchingDepartmentStudents() {
        List<Student> cseStudents = studentRepository.findByDepartment("CSE");
        assertEquals(2, cseStudents.size());
        assertTrue(cseStudents.stream().allMatch(s -> "CSE".equals(s.getDepartment())));
    }

    @Test
    void findByStudentName_ReturnsExactMatch() {
        List<Student> matches = studentRepository.findByStudentName("Priya Nair");
        assertEquals(1, matches.size());
        assertEquals(priya.getEmail(), matches.get(0).getEmail());
    }

    @Test
    void findByMarksGreaterThan_FiltersAboveThreshold() {
        List<Student> highScorers = studentRepository.findByMarksGreaterThan(85);
        assertEquals(2, highScorers.size());
        assertTrue(highScorers.stream().anyMatch(s -> s.getStudentId().equals(aarav.getStudentId())));
        assertTrue(highScorers.stream().anyMatch(s -> s.getStudentId().equals(priya.getStudentId())));
    }
}
