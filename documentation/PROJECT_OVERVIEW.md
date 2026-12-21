Project Overview
================

The Student Management System is a full-stack web application built for the Wipro TalentNext practical evaluation. An administrator signs in with JWT authentication and can register, view, search, filter, update, and delete student records stored in MySQL 8/9.

Core Features
-------------

1. JWT login via `POST /api/auth/login` protecting all `/api/students/**` routes.
2. Student registration with frontend and backend validation (`@NotBlank`, `@Email`, `@Min(0)`, `@Max(100)`, `@Size`).
3. Duplicate email protection returning `409 Conflict` via `DuplicateStudentException`.
4. Dashboard statistics (`GET /api/students/stats`) showing total students, overall average marks, and department counts.
5. Name search (case-insensitive), department filter, and marks threshold filtering.
6. Pagination and sorting on `GET /api/students`.
7. Swagger UI docs at `http://localhost:8082/swagger-ui/index.html`.
