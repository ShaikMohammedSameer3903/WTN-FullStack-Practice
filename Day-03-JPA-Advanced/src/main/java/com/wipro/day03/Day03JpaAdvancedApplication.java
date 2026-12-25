package com.wipro.day03;

import com.wipro.day03.entity.Address;
import com.wipro.day03.entity.Course;
import com.wipro.day03.entity.Department;
import com.wipro.day03.entity.Student;
import com.wipro.day03.repository.CourseRepository;
import com.wipro.day03.repository.DepartmentRepository;
import com.wipro.day03.repository.StudentRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Profile;
import org.springframework.transaction.support.TransactionTemplate;

import java.util.List;

@SpringBootApplication
public class Day03JpaAdvancedApplication {

    public static void main(String[] args) {
        SpringApplication.run(Day03JpaAdvancedApplication.class, args);
    }

    @Bean
    @Profile("!test")
    CommandLineRunner seedDemoData(
            TransactionTemplate transactionTemplate,
            DepartmentRepository departmentRepository,
            CourseRepository courseRepository,
            StudentRepository studentRepository) {
        return args -> transactionTemplate.executeWithoutResult(status -> {
            if (studentRepository.count() > 0) {
                return;
            }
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
        });
    }
}
