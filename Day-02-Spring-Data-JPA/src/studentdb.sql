-- =====================================================
-- Student Management System - Database Schema
-- Database: studentdb
-- =====================================================

CREATE DATABASE IF NOT EXISTS studentdb
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE studentdb;

CREATE TABLE IF NOT EXISTS students (
    student_id     BIGINT       NOT NULL AUTO_INCREMENT,
    student_name   VARCHAR(100) NOT NULL,
    department     VARCHAR(50)  NOT NULL,
    email          VARCHAR(150) NOT NULL,
    marks          INT          NOT NULL,
    semester_marks VARCHAR(120) NULL,
    semester_sgpas VARCHAR(120) NULL,
    total_cgpa     DOUBLE       NULL,
    created_at     TIMESTAMP    DEFAULT CURRENT_TIMESTAMP,
    updated_at     TIMESTAMP    DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (student_id),
    UNIQUE KEY uk_students_email (email),
    CONSTRAINT chk_students_marks CHECK (marks >= 0 AND marks <= 100)
);
