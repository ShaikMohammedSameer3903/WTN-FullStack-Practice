package com.wipro.studentmanagement.mapper;

import com.wipro.studentmanagement.dto.StudentRequest;
import com.wipro.studentmanagement.dto.StudentResponse;
import com.wipro.studentmanagement.entity.Student;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.List;

@Component
public class StudentMapper {

    public Student toEntity(StudentRequest request) {
        Student student = new Student();
        applyRequest(student, request);
        return student;
    }

    public StudentResponse toResponse(Student student) {
        List<Integer> semMarks = student.getSemesterMarks() != null
                ? new ArrayList<>(student.getSemesterMarks())
                : new ArrayList<>();
        List<Double> semSgpas = student.getSemesterSgpas() != null
                ? new ArrayList<>(student.getSemesterSgpas())
                : new ArrayList<>();
        Double totalCgpa = student.getTotalCgpa();
        if (totalCgpa == null) {
            totalCgpa = computeTotalCgpa(semSgpas, student.getMarks());
        }

        return new StudentResponse(
                student.getStudentId(),
                student.getStudentName(),
                student.getDepartment(),
                student.getEmail(),
                student.getMarks(),
                semMarks,
                semSgpas,
                totalCgpa
        );
    }

    public void updateEntity(Student student, StudentRequest request) {
        applyRequest(student, request);
    }

    private void applyRequest(Student student, StudentRequest request) {
        student.setStudentName(request.getStudentName().trim());
        student.setDepartment(request.getDepartment().trim());
        student.setEmail(request.getEmail().trim().toLowerCase());

        List<Integer> semMarks = request.getSemesterMarks() != null
                ? new ArrayList<>(request.getSemesterMarks())
                : new ArrayList<>();

        List<Double> semSgpas;
        if (request.getSemesterSgpas() != null && !request.getSemesterSgpas().isEmpty()) {
            semSgpas = request.getSemesterSgpas().stream()
                    .map(this::round2)
                    .toList();
        } else if (!semMarks.isEmpty()) {
            semSgpas = semMarks.stream()
                    .map(m -> round2(m / 10.0))
                    .toList();
        } else {
            semSgpas = new ArrayList<>();
        }

        int resolvedMarks = request.getMarks() != null
                ? request.getMarks()
                : (int) Math.round(semMarks.stream().mapToInt(Integer::intValue).average().orElse(0));

        Double resolvedCgpa = request.getTotalCgpa() != null
                ? round2(request.getTotalCgpa())
                : computeTotalCgpa(semSgpas, resolvedMarks);

        student.setMarks(resolvedMarks);
        student.setSemesterMarks(semMarks);
        student.setSemesterSgpas(semSgpas);
        student.setTotalCgpa(resolvedCgpa);
    }

    private Double computeTotalCgpa(List<Double> semSgpas, Integer overallMarks) {
        if (semSgpas != null && !semSgpas.isEmpty()) {
            double avg = semSgpas.stream().mapToDouble(Double::doubleValue).average().orElse(0.0);
            return round2(avg);
        }
        if (overallMarks != null) {
            return round2(overallMarks / 10.0);
        }
        return 0.0;
    }

    private double round2(double value) {
        return Math.round(value * 100.0) / 100.0;
    }
}
