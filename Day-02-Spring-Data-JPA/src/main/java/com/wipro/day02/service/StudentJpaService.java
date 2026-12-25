package com.wipro.day02.service;

import com.wipro.day02.entity.Student;
import com.wipro.day02.repository.StudentRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class StudentJpaService {

    private final StudentRepository studentRepository;

    public StudentJpaService(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    public Student saveStudent(Student student) {
        return studentRepository.save(student);
    }

    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    public Optional<Student> getStudentById(Long id) {
        return studentRepository.findById(id);
    }

    public void deleteStudent(Long id) {
        studentRepository.deleteById(id);
    }

    public List<Student> getByDepartment(String department) {
        return studentRepository.findByDepartment(department);
    }

    public List<Student> getByStudentName(String studentName) {
        return studentRepository.findByStudentName(studentName);
    }

    public List<Student> getByMarksGreaterThan(Integer marks) {
        return studentRepository.findByMarksGreaterThan(marks);
    }
}
