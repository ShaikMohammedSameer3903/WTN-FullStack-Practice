-- =====================================================================
-- Script 03: courses Schema in studentdb (Course Service)
-- =====================================================================

USE studentdb;

CREATE TABLE IF NOT EXISTS courses (
    course_id       BIGINT       NOT NULL AUTO_INCREMENT,
    course_code     VARCHAR(20)  NOT NULL,
    course_name     VARCHAR(120) NOT NULL,
    department      VARCHAR(50)  NOT NULL,
    credits         INT          NOT NULL,
    instructor_name VARCHAR(100) NOT NULL,
    max_capacity    INT          NOT NULL,
    description     VARCHAR(500) NULL,
    created_at      DATETIME(6)  NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    updated_at      DATETIME(6)  NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
    PRIMARY KEY (course_id),
    UNIQUE KEY uk_courses_code (course_code),
    CONSTRAINT chk_courses_credits CHECK (credits >= 1 AND credits <= 6),
    CONSTRAINT chk_courses_capacity CHECK (max_capacity >= 5 AND max_capacity <= 500)
);
