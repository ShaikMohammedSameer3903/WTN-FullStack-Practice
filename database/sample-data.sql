-- =====================================================
-- Student Management System - Sample Data & CRUD Queries
-- =====================================================

USE studentdb;

INSERT IGNORE INTO students (student_name, department, email, marks) VALUES
('Aarav Sharma',    'CSE',   'aarav.sharma@wipro.edu',    92),
('Priya Nair',      'ECE',   'priya.nair@wipro.edu',      88),
('Rohan Verma',     'IT',    'rohan.verma@wipro.edu',     76),
('Sneha Reddy',     'CSE',   'sneha.reddy@wipro.edu',     95),
('Karthik Iyer',    'MECH',  'karthik.iyer@wipro.edu',    68),
('Ananya Gupta',    'EEE',   'ananya.gupta@wipro.edu',    84),
('Vikram Singh',    'CSE',   'vikram.singh@wipro.edu',    79),
('Meera Krishnan',  'IT',    'meera.krishnan@wipro.edu',  91),
('Sameer Shaik',    'CSE',   'sameer.shaik@wipro.edu',    96),
('Divya Menon',     'ECE',   'divya.menon@wipro.edu',     89),
('Arjun Kulkarni',  'IT',    'arjun.kulkarni@wipro.edu',  82),
('Neha Joshi',      'CIVIL', 'neha.joshi@wipro.edu',      77),
('Rahul Deshmukh',  'EEE',   'rahul.deshmukh@wipro.edu',  90),
('Pooja Patel',     'MECH',  'pooja.patel@wipro.edu',     85),
('Siddharth Rao',   'CSE',   'siddharth.rao@wipro.edu',   93);

-- Retrieve all students
SELECT * FROM students ORDER BY student_id DESC;

-- Search by name
SELECT * FROM students WHERE LOWER(student_name) LIKE LOWER('%sameer%');

-- Filter by department
SELECT * FROM students WHERE department = 'CSE';

-- Students with marks > 80
SELECT * FROM students WHERE marks > 80 ORDER BY marks DESC;

-- Update a student
UPDATE students SET marks = 94, department = 'CSE' WHERE student_id = 1;

-- Delete a student
DELETE FROM students WHERE student_id = 5;
