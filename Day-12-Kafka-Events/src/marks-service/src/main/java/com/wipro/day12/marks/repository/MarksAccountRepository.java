package com.wipro.day12.marks.repository;

import com.wipro.day12.marks.entity.MarksAccount;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface MarksAccountRepository extends JpaRepository<MarksAccount, Long> {

    Optional<MarksAccount> findByStudentId(Long studentId);

    boolean existsByStudentId(Long studentId);
}
