# Day 01 — Spring REST API Fundamentals

## Objective
Build the core Spring Boot REST API for the Student Management System (`StudentController`, `AuthController`, `Student`, `CorsConfig`), running on port `8082`.

## Files in `src/` (Synced with `backend/student-management`)
- `StudentManagementApplication.java` — Main entry point + OpenAPI definition
- `controller/StudentController.java` — `GET`, `POST`, `PUT`, `DELETE`, search, department, and marks endpoints under `/api/students`
- `controller/AuthController.java` — `POST /api/auth/login`
- `entity/Student.java` — Student model
- `config/CorsConfig.java` — Allows React frontend (`http://localhost:5173`) to call `/api/**`

## Run & Verify
```powershell
cd ..\backend\student-management
.\mvnw.cmd spring-boot:run
```
- Base API: `http://localhost:8082/api/students`
- Swagger UI: `http://localhost:8082/swagger-ui/index.html`
- Import `..\postman\Student-Management-API.postman_collection.json` in Postman.
