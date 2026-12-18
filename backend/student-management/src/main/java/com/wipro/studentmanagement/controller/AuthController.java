package com.wipro.studentmanagement.controller;

import com.wipro.studentmanagement.dto.LoginRequest;
import com.wipro.studentmanagement.dto.LoginResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/auth")
@Tag(name = "Authentication", description = "Admin login endpoint backed by .env credentials")
public class AuthController {

    @Value("${app.auth.username:admin}")
    private String configuredUsername;

    @Value("${app.auth.password:shaik}")
    private String configuredPassword;

    @Value("${app.auth.role:ADMIN}")
    private String configuredRole;

    @Operation(summary = "Authenticate administrator")
    @PostMapping("/login")
    public ResponseEntity<?> login(@Valid @RequestBody LoginRequest request) {
        if (!configuredUsername.equals(request.getUsername().trim())
                || !configuredPassword.equals(request.getPassword())) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("message", "Invalid username or password"));
        }

        String sessionToken = UUID.randomUUID().toString();
        return ResponseEntity.ok(new LoginResponse(configuredUsername, configuredRole, sessionToken));
    }
}
