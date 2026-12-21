package com.wipro.studentmanagement.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Convert;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "students")
public class Student {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "student_id")
    private Long studentId;

    @Column(name = "student_name", nullable = false, length = 100)
    private String studentName;

    @Column(name = "department", nullable = false, length = 50)
    private String department;

    @Column(name = "email", nullable = false, unique = true, length = 150)
    private String email;

    @Column(name = "marks", nullable = false)
    private Integer marks;

    @Convert(converter = IntegerListConverter.class)
    @Column(name = "semester_marks", length = 120)
    private List<Integer> semesterMarks = new ArrayList<>();

    @Convert(converter = DoubleListConverter.class)
    @Column(name = "semester_sgpas", length = 120)
    private List<Double> semesterSgpas = new ArrayList<>();

    @Column(name = "total_cgpa")
    private Double totalCgpa;

    public Student() {
    }

    public Student(Long studentId, String studentName, String department, String email, Integer marks) {
        this.studentId = studentId;
        this.studentName = studentName;
        this.department = department;
        this.email = email;
        this.marks = marks;
    }

    public Student(
            Long studentId,
            String studentName,
            String department,
            String email,
            Integer marks,
            List<Integer> semesterMarks,
            List<Double> semesterSgpas,
            Double totalCgpa) {
        this.studentId = studentId;
        this.studentName = studentName;
        this.department = department;
        this.email = email;
        this.marks = marks;
        this.semesterMarks = semesterMarks != null ? new ArrayList<>(semesterMarks) : new ArrayList<>();
        this.semesterSgpas = semesterSgpas != null ? new ArrayList<>(semesterSgpas) : new ArrayList<>();
        this.totalCgpa = totalCgpa;
    }

    public Long getStudentId() {
        return studentId;
    }

    public void setStudentId(Long studentId) {
        this.studentId = studentId;
    }

    public String getStudentName() {
        return studentName;
    }

    public void setStudentName(String studentName) {
        this.studentName = studentName;
    }

    public String getDepartment() {
        return department;
    }

    public void setDepartment(String department) {
        this.department = department;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public Integer getMarks() {
        return marks;
    }

    public void setMarks(Integer marks) {
        this.marks = marks;
    }

    public List<Integer> getSemesterMarks() {
        return semesterMarks;
    }

    public void setSemesterMarks(List<Integer> semesterMarks) {
        this.semesterMarks = semesterMarks != null ? new ArrayList<>(semesterMarks) : new ArrayList<>();
    }

    public List<Double> getSemesterSgpas() {
        return semesterSgpas;
    }

    public void setSemesterSgpas(List<Double> semesterSgpas) {
        this.semesterSgpas = semesterSgpas != null ? new ArrayList<>(semesterSgpas) : new ArrayList<>();
    }

    public Double getTotalCgpa() {
        return totalCgpa;
    }

    public void setTotalCgpa(Double totalCgpa) {
        this.totalCgpa = totalCgpa;
    }
}
