package com.wipro.day12.marks.controller;

import com.wipro.day12.marks.entity.MarksAccount;
import com.wipro.day12.marks.repository.MarksAccountRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/marks")
public class MarksController {

    private final MarksAccountRepository marksAccountRepository;

    public MarksController(MarksAccountRepository marksAccountRepository) {
        this.marksAccountRepository = marksAccountRepository;
    }

    @GetMapping
    public ResponseEntity<List<MarksAccount>> getAllMarksAccounts() {
        return ResponseEntity.ok(marksAccountRepository.findAll());
    }

    @GetMapping("/student/{studentId}")
    public ResponseEntity<MarksAccount> getByStudentId(@PathVariable Long studentId) {
        return marksAccountRepository.findByStudentId(studentId)
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }
}
