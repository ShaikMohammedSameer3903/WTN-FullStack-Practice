package com.wipro.day03;

import com.wipro.day03.dto.StudentSummaryDto;
import com.wipro.day03.entity.Address;
import com.wipro.day03.entity.Course;
import com.wipro.day03.entity.Department;
import com.wipro.day03.entity.Student;
import com.wipro.day03.repository.CourseRepository;
import com.wipro.day03.repository.DepartmentRepository;
import com.wipro.day03.repository.StudentRepository;
import com.wipro.day03.service.StudentAdvancedService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.data.domain.Page;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

import static org.junit.jupiter.api.Assertions.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
@Transactional
class Day03JpaAdvancedTests {

    @Autowired
    private StudentRepository studentRepository;

    @Autowired
    private DepartmentRepository departmentRepository;

    @Autowired
    private CourseRepository courseRepository;

    @Autowired
    private StudentAdvancedService studentAdvancedService;

    @Autowired
    private MockMvc mockMvc;

    @BeforeEach
    void setUp() {
        studentRepository.deleteAll();
        departmentRepository.deleteAll();
        courseRepository.deleteAll();

        Department cse = departmentRepository.save(new Department("CSE", "Computer Science", "Dr. Rao"));
        Department ece = departmentRepository.save(new Department("ECE", "Electronics", "Dr. Menon"));

        Course springCourse = courseRepository.save(new Course("CS301", "Spring Boot Microservices", 4));
        Course jpaCourse = courseRepository.save(new Course("CS302", "Advanced JPA & Databases", 3));

        Student s1 = new Student("Zoya Khan", "CSE", "zoya@wipro.edu", 94);
        s1.assignAddress(new Address("12 MG Road", "Bengaluru", "KA", "560001"));
        cse.addStudent(s1);
        s1.enrollCourse(springCourse);
        s1.enrollCourse(jpaCourse);

        Student s2 = new Student("Aarav Sharma", "CSE", "aarav@wipro.edu", 86);
        s2.assignAddress(new Address("45 Jubilee Hills", "Hyderabad", "TS", "500033"));
        cse.addStudent(s2);
        s2.enrollCourse(springCourse);

        Student s3 = new Student("Meera Iyer", "ECE", "meera@wipro.edu", 91);
        s3.assignAddress(new Address("8 Anna Nagar", "Chennai", "TN", "600040"));
        ece.addStudent(s3);
        s3.enrollCourse(jpaCourse);

        studentRepository.saveAll(List.of(s1, s2, s3));
    }

    @Test
    void paginationAndSorting_ByNameAscAndMarksDesc() {
        Page<StudentSummaryDto> byName = studentAdvancedService.getStudents(0, 2, "studentName", "asc", null);
        assertEquals(3, byName.getTotalElements());
        assertEquals(2, byName.getTotalPages());
        assertEquals("Aarav Sharma", byName.getContent().get(0).studentName());
        assertEquals("Meera Iyer", byName.getContent().get(1).studentName());

        Page<StudentSummaryDto> byMarksDesc = studentAdvancedService.getStudents(0, 3, "marks", "desc", null);
        assertEquals("Zoya Khan", byMarksDesc.getContent().get(0).studentName());
        assertEquals(94, byMarksDesc.getContent().get(0).marks());
    }

    @Test
    void paginationAndFilterByDepartment_ReturnsOnlyCseStudents() {
        Page<StudentSummaryDto> csePage = studentAdvancedService.getStudents(0, 5, "marks", "desc", "CSE");
        assertEquals(2, csePage.getTotalElements());
        assertTrue(csePage.getContent().stream().allMatch(s -> "CSE".equals(s.department())));
    }

    @Test
    void relationships_OneToOne_OneToMany_ManyToMany_WorkCorrectly() {
        Department cse = departmentRepository.findByCodeIgnoreCase("CSE").orElseThrow();
        assertEquals(2, cse.getStudents().size());

        List<Student> bengaluruStudents = studentRepository.findStudentsByCity("Bengaluru");
        assertEquals(1, bengaluruStudents.size());
        assertEquals("Zoya Khan", bengaluruStudents.get(0).getStudentName());
        assertEquals("560001", bengaluruStudents.get(0).getAddress().getPostalCode());

        List<Student> springStudents = studentRepository.findStudentsByCourseCode("CS301");
        assertEquals(2, springStudents.size());
    }

    @Test
    void customJpqlQueries_ReturnExpectedAggregatesAndFilters() {
        List<StudentSummaryDto> topPerformers = studentAdvancedService.getTopPerformers(90);
        assertEquals(2, topPerformers.size());

        var summary = studentAdvancedService.getDepartmentSummary();
        assertEquals(2, summary.size());
    }

    @Test
    void controllerEndpoints_ReturnPaginatedAndJpqlResults() throws Exception {
        mockMvc.perform(get("/api/advanced/students?page=0&size=2&sortBy=marks&sortDir=desc"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.content[0].studentName").value("Zoya Khan"))
                .andExpect(jsonPath("$.content[0].city").value("Bengaluru"));

        mockMvc.perform(get("/api/advanced/students/by-course/CS302"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(2));
    }
}
