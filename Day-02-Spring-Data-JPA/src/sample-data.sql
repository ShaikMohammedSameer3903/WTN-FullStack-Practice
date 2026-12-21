-- =====================================================
-- Student Management System - Sample Data & CRUD Queries
-- =====================================================

USE studentdb;

INSERT IGNORE INTO students (student_name, department, email, marks, semester_marks, semester_sgpas, total_cgpa) VALUES
('Aarav Sharma',    'CSE',   'aarav.sharma@wipro.edu',    92, '88,90,91,92,93,92,94,96', '8.8,9.0,9.1,9.2,9.3,9.2,9.4,9.6', 9.20),
('Priya Nair',      'ECE',   'priya.nair@wipro.edu',      88, '84,86,87,88,89,89,90,91', '8.4,8.6,8.7,8.8,8.9,8.9,9.0,9.1', 8.80),
('Rohan Verma',     'IT',    'rohan.verma@wipro.edu',     76, '72,74,75,76,77,77,78,79', '7.2,7.4,7.5,7.6,7.7,7.7,7.8,7.9', 7.60),
('Sneha Reddy',     'CSE',   'sneha.reddy@wipro.edu',     95, '92,93,94,95,95,96,97,98', '9.2,9.3,9.4,9.5,9.5,9.6,9.7,9.8', 9.50),
('Karthik Iyer',    'MECH',  'karthik.iyer@wipro.edu',    68, '64,65,67,68,69,69,70,72', '6.4,6.5,6.7,6.8,6.9,6.9,7.0,7.2', 6.80),
('Ananya Gupta',    'EEE',   'ananya.gupta@wipro.edu',    84, '80,82,83,84,84,85,86,88', '8.0,8.2,8.3,8.4,8.4,8.5,8.6,8.8', 8.40),
('Vikram Singh',    'CSE',   'vikram.singh@wipro.edu',    79, '75,77,78,79,80,80,81,82', '7.5,7.7,7.8,7.9,8.0,8.0,8.1,8.2', 7.90),
('Meera Krishnan',  'IT',    'meera.krishnan@wipro.edu',  91, '88,89,90,91,91,92,93,94', '8.8,8.9,9.0,9.1,9.1,9.2,9.3,9.4', 9.10),
('Sameer Shaik',    'CSE',   'sameer.shaik@wipro.edu',    96, '93,94,95,96,96,97,98,99', '9.3,9.4,9.5,9.6,9.6,9.7,9.8,9.9', 9.60),
('Divya Menon',     'ECE',   'divya.menon@wipro.edu',     89, '85,87,88,89,89,90,91,93', '8.5,8.7,8.8,8.9,8.9,9.0,9.1,9.3', 8.90),
('Arjun Kulkarni',  'IT',    'arjun.kulkarni@wipro.edu',  82, '78,80,81,82,82,83,84,86', '7.8,8.0,8.1,8.2,8.2,8.3,8.4,8.6', 8.20),
('Neha Joshi',      'CIVIL', 'neha.joshi@wipro.edu',      77, '73,75,76,77,77,78,79,81', '7.3,7.5,7.6,7.7,7.7,7.8,7.9,8.1', 7.70),
('Rahul Deshmukh',  'EEE',   'rahul.deshmukh@wipro.edu',  90, '86,88,89,90,91,91,92,93', '8.6,8.8,8.9,9.0,9.1,9.1,9.2,9.3', 9.00),
('Pooja Patel',     'MECH',  'pooja.patel@wipro.edu',     85, '81,83,84,85,85,86,87,89', '8.1,8.3,8.4,8.5,8.5,8.6,8.7,8.9', 8.50),
('Siddharth Rao',   'CSE',   'siddharth.rao@wipro.edu',   93, '90,91,92,93,93,94,95,96', '9.0,9.1,9.2,9.3,9.3,9.4,9.5,9.6', 9.30);

-- Retrieve all students
SELECT * FROM students ORDER BY student_id DESC;

-- Search by name
SELECT * FROM students WHERE LOWER(student_name) LIKE LOWER('%sameer%');

-- Filter by department
SELECT * FROM students WHERE department = 'CSE';

-- Students with marks > 80
SELECT * FROM students WHERE marks > 80 ORDER BY marks DESC;
