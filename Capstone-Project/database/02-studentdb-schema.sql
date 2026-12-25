-- =====================================================================
-- Script 02: studentdb Schema (users + capstone_students)
-- Note: Uses capstone_students so Day 01/02 students table in studentdb
-- remains intact without column conflicts.
-- =====================================================================

USE studentdb;

CREATE TABLE IF NOT EXISTS users (
    user_id           BIGINT       NOT NULL AUTO_INCREMENT,
    username          VARCHAR(60)  NOT NULL,
    password_hash     VARCHAR(120) NOT NULL,
    full_name         VARCHAR(100) NOT NULL,
    email             VARCHAR(150) NOT NULL,
    role              VARCHAR(20)  NOT NULL,
    linked_student_id BIGINT       NULL,
    created_at        DATETIME(6)  NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    PRIMARY KEY (user_id),
    UNIQUE KEY uk_users_username (username),
    UNIQUE KEY uk_users_email (email),
    CONSTRAINT chk_users_role CHECK (role IN ('ROLE_ADMIN', 'ROLE_FACULTY', 'ROLE_STUDENT'))
);

CREATE TABLE IF NOT EXISTS capstone_students (
    student_id   BIGINT       NOT NULL AUTO_INCREMENT,
    roll_number  VARCHAR(30)  NOT NULL,
    student_name VARCHAR(100) NOT NULL,
    department   VARCHAR(50)  NOT NULL,
    email        VARCHAR(150) NOT NULL,
    marks        INT          NOT NULL,
    phone        VARCHAR(20)  NULL,
    created_at   DATETIME(6)  NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    updated_at   DATETIME(6)  NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
    PRIMARY KEY (student_id),
    UNIQUE KEY uk_capstone_students_roll (roll_number),
    UNIQUE KEY uk_capstone_students_email (email),
    CONSTRAINT chk_capstone_students_marks CHECK (marks >= 0 AND marks <= 100)
);
