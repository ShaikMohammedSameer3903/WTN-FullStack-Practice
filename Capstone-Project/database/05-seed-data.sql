-- =====================================================================
-- Script 05: Seed Data in studentdb
-- Demo Credentials:
--   admin    / Admin@123   (ROLE_ADMIN)
--   faculty1 / Faculty@123 (ROLE_FACULTY)
--   student1 / Student@123 (ROLE_STUDENT)
-- =====================================================================

USE studentdb;

INSERT INTO capstone_students (student_id, roll_number, student_name, department, email, marks, phone)
VALUES
  (1, 'WTN2026CSE001', 'Aarav Verma', 'CSE', 'aarav.verma@wipro.edu', 88, '9876543210'),
  (2, 'WTN2026IT002', 'Priya Nair', 'IT', 'priya.nair@wipro.edu', 92, '9876501234'),
  (3, 'WTN2026ECE003', 'Rohan Deshmukh', 'ECE', 'rohan.deshmukh@wipro.edu', 79, '9812345670'),
  (4, 'WTN2026CSE004', 'Sneha Iyer', 'CSE', 'sneha.iyer@wipro.edu', 95, '9822334455')
ON DUPLICATE KEY UPDATE student_name = VALUES(student_name);

INSERT INTO users (user_id, username, password_hash, full_name, email, role, linked_student_id)
VALUES
  (1, 'admin', '$2a$10$1o1MvZqo/GnNP.MwlZbWbeZ3VQpZCV.t4XfOfAQiMxtQmbmEV2dDG', 'System Administrator', 'admin@wipro.edu', 'ROLE_ADMIN', NULL),
  (2, 'faculty1', '$2a$10$MgZZZaiA3aZJXoEAp/rUSe6Q7Tl/HckwH3sddmp53eWIB9Jo9JELW', 'Dr. Ananya Sharma', 'ananya.sharma@wipro.edu', 'ROLE_FACULTY', NULL),
  (3, 'student1', '$2a$10$nKOJNB/vGSjUi6zPePVxU.2QR406HGSNKuKipui/K2ksvpBS1SdB2', 'Aarav Verma', 'aarav.verma@wipro.edu', 'ROLE_STUDENT', 1)
ON DUPLICATE KEY UPDATE full_name = VALUES(full_name);

INSERT INTO courses (course_id, course_code, course_name, department, credits, instructor_name, max_capacity, description)
VALUES
  (1, 'CS301', 'Microservices Architecture', 'CSE', 4, 'Dr. Ananya Sharma', 60, 'Spring Boot, Eureka, API Gateway, Resilience4J, and Kafka'),
  (2, 'CS302', 'Distributed Data Systems', 'CSE', 4, 'Prof. Vikram Rao', 50, 'Partitioning, replication, and event-driven streams'),
  (3, 'IT204', 'Full Stack Web Engineering', 'IT', 3, 'Prof. Kavita Menon', 70, 'React, TypeScript, REST APIs, and JWT security'),
  (4, 'EC310', 'Embedded IoT Networks', 'ECE', 3, 'Dr. Rajesh Kulkarni', 45, 'Real-time telemetry and microcontroller protocols')
ON DUPLICATE KEY UPDATE course_name = VALUES(course_name);

INSERT INTO mark_records (mark_id, student_id, student_name, course_id, course_code, exam_type, marks_obtained, max_marks, grade, remarks)
VALUES
  (1, 1, 'Aarav Verma', 1, 'CS301', 'FINAL', 88, 100, 'A', 'Strong microservices implementation'),
  (2, 1, 'Aarav Verma', 2, 'CS302', 'MIDTERM', 91, 100, 'A+', 'Top score in Kafka lab'),
  (3, 2, 'Priya Nair', 3, 'IT204', 'FINAL', 94, 100, 'A+', 'Outstanding React & JWT integration'),
  (4, 3, 'Rohan Deshmukh', 4, 'EC310', 'FINAL', 76, 100, 'B', 'Solid hardware integration')
ON DUPLICATE KEY UPDATE marks_obtained = VALUES(marks_obtained);

INSERT INTO notification_logs (notification_id, event_id, event_type, student_id, student_name, department, email, message)
VALUES
  (1, 'seed-evt-001', 'STUDENT_REGISTERED', 1, 'Aarav Verma', 'CSE', 'aarav.verma@wipro.edu', 'Onboarding notification for Aarav Verma (Roll: WTN2026CSE001, Dept: CSE) - marks ledger initialized.'),
  (2, 'seed-evt-002', 'STUDENT_REGISTERED', 2, 'Priya Nair', 'IT', 'priya.nair@wipro.edu', 'Onboarding notification for Priya Nair (Roll: WTN2026IT002, Dept: IT) - marks ledger initialized.')
ON DUPLICATE KEY UPDATE message = VALUES(message);
