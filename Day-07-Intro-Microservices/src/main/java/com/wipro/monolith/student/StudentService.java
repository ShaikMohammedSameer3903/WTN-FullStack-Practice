package com.wipro.monolith.student;

import com.wipro.monolith.common.DuplicateResourceException;
import com.wipro.monolith.common.ResourceNotFoundException;
import com.wipro.monolith.department.Department;
import com.wipro.monolith.department.DepartmentService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/**
 * Business logic for the Student module. Depends directly on DepartmentService.
 */
@Service
@Transactional(readOnly = true)
public class StudentService {

    private final StudentRepository studentRepository;
    private final DepartmentService departmentService;

    public StudentService(StudentRepository studentRepository, DepartmentService departmentService) {
        this.studentRepository = studentRepository;
        this.departmentService = departmentService;
    }

    @Transactional
    public StudentDto.Response create(StudentDto.Request request) {
        if (studentRepository.existsByEmailIgnoreCase(request.email())) {
            throw new DuplicateResourceException("Student email already exists: " + request.email());
        }
        Department department = departmentService.getEntityById(request.departmentId());
        Student saved = studentRepository.save(new Student(request.name(), request.email(), department));
        return StudentDto.Response.from(saved);
    }

    public List<StudentDto.Response> findAll() {
        return studentRepository.findAll().stream()
                .map(StudentDto.Response::from)
                .toList();
    }

    public Student getEntityById(Long id) {
        return studentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found with id: " + id));
    }

    public StudentDto.Response findById(Long id) {
        return StudentDto.Response.from(getEntityById(id));
    }

    public List<StudentDto.Response> findByDepartment(Long departmentId) {
        return studentRepository.findByDepartmentId(departmentId).stream()
                .map(StudentDto.Response::from)
                .toList();
    }
}
