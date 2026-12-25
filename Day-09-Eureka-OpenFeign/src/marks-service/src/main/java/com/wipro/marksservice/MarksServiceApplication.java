package com.wipro.marksservice;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;
import org.springframework.cloud.openfeign.EnableFeignClients;

/**
 * Marks Microservice using Eureka discovery, OpenFeign clients, and Spring Cloud LoadBalancer.
 */
@SpringBootApplication
@EnableDiscoveryClient
@EnableFeignClients
public class MarksServiceApplication {

    public static void main(String[] args) {
        SpringApplication.run(MarksServiceApplication.class, args);
    }
}
