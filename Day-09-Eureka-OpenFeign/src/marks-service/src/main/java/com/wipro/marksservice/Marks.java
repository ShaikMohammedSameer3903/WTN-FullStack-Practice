package com.wipro.marksservice;

import jakarta.persistence.*;

@Entity
@Table(name = "marks")
public class Marks {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private Long studentId;

    @Column(nullable = false)
    private Long courseId;

    @Column(nullable = false)
    private int score;

    @Column(nullable = false, length = 20)
    private String semester;

    public Marks() {}

    public Marks(Long studentId, Long courseId, int score, String semester) {
        this.studentId = studentId;
        this.courseId = courseId;
        this.score = score;
        this.semester = semester;
    }

    public Long getId() { return id; }
    public Long getStudentId() { return studentId; }
    public Long getCourseId() { return courseId; }
    public int getScore() { return score; }
    public String getSemester() { return semester; }

    public String computeGrade() {
        if (score >= 90) return "A+";
        if (score >= 80) return "A";
        if (score >= 70) return "B";
        if (score >= 60) return "C";
        if (score >= 40) return "D";
        return "F";
    }
}
