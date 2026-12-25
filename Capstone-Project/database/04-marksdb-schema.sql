-- =====================================================================
-- Script 04: marks Schema in studentdb (mark_records + notification_logs)
-- =====================================================================

USE studentdb;

CREATE TABLE IF NOT EXISTS mark_records (
    mark_id        BIGINT       NOT NULL AUTO_INCREMENT,
    student_id     BIGINT       NOT NULL,
    student_name   VARCHAR(100) NOT NULL,
    course_id      BIGINT       NOT NULL,
    course_code    VARCHAR(20)  NOT NULL,
    exam_type      VARCHAR(20)  NOT NULL,
    marks_obtained INT          NOT NULL,
    max_marks      INT          NOT NULL,
    grade          VARCHAR(5)   NOT NULL,
    remarks        VARCHAR(250) NULL,
    updated_at     DATETIME(6)  NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
    PRIMARY KEY (mark_id),
    INDEX idx_marks_student (student_id),
    INDEX idx_marks_course (course_id),
    CONSTRAINT chk_marks_obtained CHECK (marks_obtained >= 0 AND marks_obtained <= max_marks)
);

CREATE TABLE IF NOT EXISTS notification_logs (
    notification_id BIGINT       NOT NULL AUTO_INCREMENT,
    event_id        VARCHAR(64)  NOT NULL,
    event_type      VARCHAR(40)  NOT NULL,
    student_id      BIGINT       NOT NULL,
    student_name    VARCHAR(100) NOT NULL,
    department      VARCHAR(50)  NOT NULL,
    email           VARCHAR(150) NOT NULL,
    message         VARCHAR(400) NOT NULL,
    received_at     DATETIME(6)  NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    PRIMARY KEY (notification_id),
    INDEX idx_notif_student (student_id)
);
