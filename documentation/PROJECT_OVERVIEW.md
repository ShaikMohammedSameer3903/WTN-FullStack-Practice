# Project Overview

The **Student Management System** is a full-stack web application designed for the Wipro TalentNext practical evaluation. It enables administrators to register, view, search, filter, update, and delete student records backed by a persistent MySQL 8 database.

## Core Features
1. **Student Registration** with frontend and backend validation (`@NotBlank`, `@Email`, `@Min(0)`, `@Max(100)`).
2. **Duplicate Email Prevention** (`409 Conflict` via `DuplicateStudentException`).
3. **Dashboard Analytics** showing total students, average marks, department distribution, and recent registrations.
4. **Search & Filtering** by student name (case-insensitive) and department.
5. **Pagination & Sorting** on `GET /api/students`.
6. **Interactive API Docs** via Swagger UI at `/swagger-ui/index.html`.
