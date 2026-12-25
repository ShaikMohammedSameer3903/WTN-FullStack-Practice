package com.wipro.capstone.student.config;

import com.wipro.capstone.student.entity.Role;
import com.wipro.capstone.student.entity.Student;
import com.wipro.capstone.student.entity.UserAccount;
import com.wipro.capstone.student.repository.StudentRepository;
import com.wipro.capstone.student.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Profile;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
@Profile("!test")
public class DataInitializer {

    @Bean
    CommandLineRunner seedDefaultUsersAndStudents(
            UserRepository userRepository,
            StudentRepository studentRepository,
            PasswordEncoder passwordEncoder) {
        return args -> {
            if (studentRepository.count() == 0) {
                Student s1 = new Student();
                s1.setRollNumber("WTN2026CSE001");
                s1.setStudentName("Aarav Verma");
                s1.setDepartment("CSE");
                s1.setEmail("aarav.verma@wipro.edu");
                s1.setMarks(88);
                s1.setPhone("9876543210");
                studentRepository.save(s1);

                Student s2 = new Student();
                s2.setRollNumber("WTN2026IT002");
                s2.setStudentName("Priya Nair");
                s2.setDepartment("IT");
                s2.setEmail("priya.nair@wipro.edu");
                s2.setMarks(92);
                s2.setPhone("9876501234");
                studentRepository.save(s2);
            }

            seedUser(userRepository, passwordEncoder, "admin", "Admin@123",
                    "System Administrator", "admin@wipro.edu", Role.ROLE_ADMIN, null);
            seedUser(userRepository, passwordEncoder, "faculty1", "Faculty@123",
                    "Dr. Ananya Sharma", "ananya.sharma@wipro.edu", Role.ROLE_FACULTY, null);
            seedUser(userRepository, passwordEncoder, "student1", "Student@123",
                    "Aarav Verma", "aarav.verma@wipro.edu", Role.ROLE_STUDENT, 1L);
        };
    }

    private void seedUser(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder,
            String username,
            String rawPassword,
            String fullName,
            String email,
            Role role,
            Long linkedStudentId) {
        if (!userRepository.existsByUsernameIgnoreCase(username)) {
            UserAccount account = new UserAccount();
            account.setUsername(username);
            account.setPasswordHash(passwordEncoder.encode(rawPassword));
            account.setFullName(fullName);
            account.setEmail(email);
            account.setRole(role);
            account.setLinkedStudentId(linkedStudentId);
            userRepository.save(account);
        }
    }
}
