# Testing Guide

## Unit Testing vs Integration Testing
- **Unit Testing (`StudentServiceTest`)**: Tests business logic in isolation using `@Mock` for `StudentRepository` and `StudentMapper`, and `@InjectMocks` for `StudentService`. Fast, no database or HTTP server required.
- **Controller Slice Testing (`StudentControllerTest`)**: Uses `@WebMvcTest(StudentController.class)` and `MockMvc` to test HTTP routing, JSON serialization, `@Valid` validation, and HTTP status codes (`201`, `400`, `404`, `204`).

## Running Backend Tests
```powershell
cd Day-01-Spring-REST\src\backend\student-management
.\mvnw.cmd test
```

## Manual Testing via Swagger & Postman
1. Open `http://localhost:8082/swagger-ui/index.html` to test endpoints interactively.
2. Or import `postman/Student-Management-API.postman_collection.json` into Postman.
