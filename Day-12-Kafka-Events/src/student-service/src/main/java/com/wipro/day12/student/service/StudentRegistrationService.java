package com.wipro.day12.student.service;

import com.wipro.day12.student.dto.StudentRegistrationRequest;
import com.wipro.day12.student.entity.Student;
import com.wipro.day12.student.event.StudentRegistrationEvent;
import com.wipro.day12.student.kafka.StudentEventProducer;
import com.wipro.day12.student.repository.StudentRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.List;
import java.util.UUID;

@Service
public class StudentRegistrationService {

    private final StudentRepository studentRepository;
    private final StudentEventProducer eventProducer;

    public StudentRegistrationService(
            StudentRepository studentRepository,
            StudentEventProducer eventProducer) {
        this.studentRepository = studentRepository;
        this.eventProducer = eventProducer;
    }

    @Transactional
    public StudentRegistrationEvent registerStudent(StudentRegistrationRequest request) {
        Student saved = studentRepository.save(new Student(
                request.rollNumber(),
                request.studentName(),
                request.department(),
                request.email()
        ));

        StudentRegistrationEvent event = new StudentRegistrationEvent(
                UUID.randomUUID().toString(),
                saved.getId(),
                saved.getRollNumber(),
                saved.getStudentName(),
                saved.getDepartment(),
                saved.getEmail(),
                Instant.now()
        );
        eventProducer.publishRegistrationEvent(event);
        return event;
    }

    public List<Student> findAllStudents() {
        return studentRepository.findAll();
    }
}
