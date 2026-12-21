package com.wipro.studentmanagement.controller;

import com.wipro.studentmanagement.dto.LoginRequest;
import com.wipro.studentmanagement.dto.LoginResponse;
import com.wipro.studentmanagement.security.JwtService;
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

@RestController
@RequestMapping("/api/auth")
@Tag(name = "Authentication", description = "Admin login endpoint backed by .env credentials")
public class AuthController {

    private final JwtService jwtService;
    private final String configuredUsername;
    private final String configuredPassword;
    private final String configuredRole;

    public AuthController(
            JwtService jwtService,
            @Value("${app.auth.username:admin}") String configuredUsername,
            @Value("${app.auth.password}") String configuredPassword,
            @Value("${app.auth.role:ADMIN}") String configuredRole) {
        this.jwtService = jwtService;
        this.configuredUsername = configuredUsername;
        this.configuredPassword = configuredPassword;
        this.configuredRole = configuredRole;
    }

    @Operation(summary = "Authenticate administrator and issue JWT")
    @PostMapping("/login")
    public ResponseEntity<?> login(@Valid @RequestBody LoginRequest request) {
        if (!configuredUsername.equals(request.getUsername().trim())
                || !configuredPassword.equals(request.getPassword())) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("message", "Invalid username or password"));
        }

        String token = jwtService.generateToken(configuredUsername, configuredRole);
        return ResponseEntity.ok(new LoginResponse(configuredUsername, configuredRole, token));
    }
}
