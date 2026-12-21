-- =====================================================
-- Student Management System - Practice UPDATE & DELETE Queries
-- Run manually for SQL practice after sample-data.sql is loaded.
-- =====================================================

USE studentdb;

-- Update a student
UPDATE students SET marks = 94, department = 'CSE' WHERE student_id = 1;

-- Delete a student
DELETE FROM students WHERE student_id = 5;
