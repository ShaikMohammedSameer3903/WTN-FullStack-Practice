package com.wipro.marksservice;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

/**
 * Service layer for Marks Service.
 */
@Service
@Transactional(readOnly = true)
public class MarksService {

    private final MarksRepository marksRepository;

    public MarksService(MarksRepository marksRepository) {
        this.marksRepository = marksRepository;
    }

    @Transactional
    public MarksDto.Response create(MarksDto.Request request) {
        Marks saved = marksRepository.save(
                new Marks(request.studentId(), request.courseId(), request.score(), request.semester())
        );
        return MarksDto.Response.from(saved);
    }

    public List<MarksDto.Response> findAll() {
        return marksRepository.findAll().stream().map(MarksDto.Response::from).toList();
    }

    public MarksDto.Response findById(Long id) {
        Marks marks = marksRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Marks record not found: " + id));
        return MarksDto.Response.from(marks);
    }

    public List<MarksDto.Response> findByStudentId(Long studentId) {
        return marksRepository.findByStudentId(studentId).stream().map(MarksDto.Response::from).toList();
    }

    public List<MarksDto.Response> findByCourseId(Long courseId) {
        return marksRepository.findByCourseId(courseId).stream().map(MarksDto.Response::from).toList();
    }

    @Transactional
    public void delete(Long id) {
        if (!marksRepository.existsById(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Marks record not found: " + id);
        }
        marksRepository.deleteById(id);
    }
}
