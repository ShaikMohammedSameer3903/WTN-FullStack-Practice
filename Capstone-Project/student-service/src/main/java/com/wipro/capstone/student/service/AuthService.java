package com.wipro.capstone.student.service;

import com.wipro.capstone.student.dto.LoginRequest;
import com.wipro.capstone.student.dto.LoginResponse;
import com.wipro.capstone.student.dto.RegisterUserRequest;
import com.wipro.capstone.student.entity.Role;
import com.wipro.capstone.student.entity.UserAccount;
import com.wipro.capstone.student.exception.DuplicateStudentException;
import com.wipro.capstone.student.exception.InvalidCredentialsException;
import com.wipro.capstone.student.repository.UserRepository;
import com.wipro.capstone.student.security.JwtService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthService(UserRepository userRepository, PasswordEncoder passwordEncoder, JwtService jwtService) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    @Transactional(readOnly = true)
    public LoginResponse login(LoginRequest request) {
        UserAccount user = userRepository.findByUsernameIgnoreCase(request.username().trim())
                .orElseThrow(() -> new InvalidCredentialsException("Invalid username or password"));

        if (!passwordEncoder.matches(request.password(), user.getPasswordHash())) {
            throw new InvalidCredentialsException("Invalid username or password");
        }

        String token = jwtService.generateToken(user.getUsername(), user.getRole().name(), user.getLinkedStudentId());
        return new LoginResponse(
                token,
                "Bearer",
                user.getUsername(),
                user.getFullName(),
                user.getRole().name(),
                user.getLinkedStudentId(),
                jwtService.getExpirationMs()
        );
    }

    @Transactional
    public LoginResponse registerStudentAccount(RegisterUserRequest request) {
        String normalizedUsername = request.username().trim().toLowerCase();
        String normalizedEmail = request.email().trim().toLowerCase();

        if (userRepository.existsByUsernameIgnoreCase(normalizedUsername)) {
            throw new DuplicateStudentException("Username already exists: " + normalizedUsername);
        }
        if (userRepository.existsByEmailIgnoreCase(normalizedEmail)) {
            throw new DuplicateStudentException("Email already registered: " + normalizedEmail);
        }

        UserAccount user = new UserAccount();
        user.setUsername(normalizedUsername);
        user.setPasswordHash(passwordEncoder.encode(request.password()));
        user.setFullName(request.fullName().trim());
        user.setEmail(normalizedEmail);
        user.setRole(Role.ROLE_STUDENT);

        UserAccount saved = userRepository.save(user);
        String token = jwtService.generateToken(saved.getUsername(), saved.getRole().name(), saved.getLinkedStudentId());
        return new LoginResponse(
                token,
                "Bearer",
                saved.getUsername(),
                saved.getFullName(),
                saved.getRole().name(),
                saved.getLinkedStudentId(),
                jwtService.getExpirationMs()
        );
    }
}
