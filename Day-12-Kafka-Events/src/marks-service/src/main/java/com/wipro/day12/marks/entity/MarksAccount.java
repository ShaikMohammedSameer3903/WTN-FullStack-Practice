package com.wipro.day12.marks.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import java.time.Instant;

@Entity
@Table(name = "marks_accounts")
public class MarksAccount {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private Long studentId;

    @Column(nullable = false, unique = true, length = 30)
    private String rollNumber;

    @Column(nullable = false, length = 100)
    private String studentName;

    @Column(nullable = false, length = 50)
    private String department;

    @Column(nullable = false)
    private Integer marksObtained;

    @Column(nullable = false, length = 30)
    private String status;

    @Column(nullable = false, length = 64)
    private String eventId;

    @Column(nullable = false)
    private Instant processedAt;

    public MarksAccount() {
    }

    public MarksAccount(
            Long studentId,
            String rollNumber,
            String studentName,
            String department,
            Integer marksObtained,
            String status,
            String eventId,
            Instant processedAt) {
        this.studentId = studentId;
        this.rollNumber = rollNumber;
        this.studentName = studentName;
        this.department = department;
        this.marksObtained = marksObtained;
        this.status = status;
        this.eventId = eventId;
        this.processedAt = processedAt;
    }

    public Long getId() {
        return id;
    }

    public Long getStudentId() {
        return studentId;
    }

    public String getRollNumber() {
        return rollNumber;
    }

    public String getStudentName() {
        return studentName;
    }

    public String getDepartment() {
        return department;
    }

    public Integer getMarksObtained() {
        return marksObtained;
    }

    public String getStatus() {
        return status;
    }

    public String getEventId() {
        return eventId;
    }

    public Instant getProcessedAt() {
        return processedAt;
    }
}
