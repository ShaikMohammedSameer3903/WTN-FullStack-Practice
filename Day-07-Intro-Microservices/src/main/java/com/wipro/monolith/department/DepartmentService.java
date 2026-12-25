package com.wipro.monolith.department;

import com.wipro.monolith.common.DuplicateResourceException;
import com.wipro.monolith.common.ResourceNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/**
 * Business logic for the Department module.
 */
@Service
@Transactional(readOnly = true)
public class DepartmentService {

    private final DepartmentRepository departmentRepository;

    public DepartmentService(DepartmentRepository departmentRepository) {
        this.departmentRepository = departmentRepository;
    }

    @Transactional
    public DepartmentDto.Response create(DepartmentDto.Request request) {
        if (departmentRepository.existsByCodeIgnoreCase(request.code())) {
            throw new DuplicateResourceException("Department code already exists: " + request.code());
        }
        Department saved = departmentRepository.save(
                new Department(request.code().toUpperCase(), request.name(), request.hodName())
        );
        return DepartmentDto.Response.from(saved);
    }

    public List<DepartmentDto.Response> findAll() {
        return departmentRepository.findAll().stream()
                .map(DepartmentDto.Response::from)
                .toList();
    }

    public Department getEntityById(Long id) {
        return departmentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Department not found with id: " + id));
    }

    public DepartmentDto.Response findById(Long id) {
        return DepartmentDto.Response.from(getEntityById(id));
    }
}
