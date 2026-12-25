package com.wipro.capstone.marks.repository;

import com.wipro.capstone.marks.entity.NotificationLog;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface NotificationLogRepository extends JpaRepository<NotificationLog, Long> {
    List<NotificationLog> findAllByOrderByReceivedAtDesc();
}
