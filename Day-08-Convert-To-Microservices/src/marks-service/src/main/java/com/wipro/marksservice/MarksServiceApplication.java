package com.wipro.marksservice;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * Independent Marks Microservice running on port 8083 with its own schema.
 */
@SpringBootApplication
public class MarksServiceApplication {

    public static void main(String[] args) {
        SpringApplication.run(MarksServiceApplication.class, args);
    }
}
