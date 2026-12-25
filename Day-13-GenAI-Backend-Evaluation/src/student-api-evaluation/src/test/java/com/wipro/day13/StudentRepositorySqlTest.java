package com.wipro.day13;

import com.wipro.day13.entity.Student;
import com.wipro.day13.repository.StudentRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;

import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;

@DataJpaTest
class StudentRepositorySqlTest {

    @Autowired
    private StudentRepository studentRepository;

    @BeforeEach
    void seedData() {
        studentRepository.deleteAll();
        studentRepository.saveAll(List.of(
                new Student("WTN-01", "Aarav", "CSE", "aarav@wipro.com", 94),
                new Student("WTN-02", "Bhavna", "CSE", "bhavna@wipro.com", 82),
                new Student("WTN-03", "Chirag", "ECE", "chirag@wipro.com", 76),
                new Student("WTN-04", "Divya", "ECE", "divya@wipro.com", 90)
        ));
    }

    @Test
    void findByDepartmentIgnoreCaseOrderByMarksDesc_ReturnsSortedDepartmentRows() {
        List<Student> cse = studentRepository.findByDepartmentIgnoreCaseOrderByMarksDesc("cse");

        assertThat(cse).extracting(Student::getRollNumber).containsExactly("WTN-01", "WTN-02");
    }

    @Test
    void findByMarksGreaterThanEqualOrderByMarksDesc_FiltersTopPerformers() {
        List<Student> top = studentRepository.findByMarksGreaterThanEqualOrderByMarksDesc(85);

        assertThat(top).extracting(Student::getStudentName).containsExactly("Aarav", "Divya");
    }

    @Test
    void fetchDepartmentSummaryNative_ComputesCountAndAverageMarks() {
        List<Object[]> summary = studentRepository.fetchDepartmentSummaryNative();

        assertThat(summary).hasSize(2);
        assertThat(summary.get(0)[0]).isEqualTo("CSE");
        assertThat(((Number) summary.get(0)[1]).longValue()).isEqualTo(2L);
        assertThat(((Number) summary.get(0)[2]).doubleValue()).isEqualTo(88.0);
        assertThat(summary.get(1)[0]).isEqualTo("ECE");
        assertThat(((Number) summary.get(1)[1]).longValue()).isEqualTo(2L);
        assertThat(((Number) summary.get(1)[2]).doubleValue()).isEqualTo(83.0);
    }
}
