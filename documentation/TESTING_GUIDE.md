Testing Guide
=============

Unit Tests vs Controller Slice Tests
------------------------------------

- Unit tests (`StudentServiceTest`): Test `StudentService` alone by mocking `StudentRepository` and `StudentMapper` with `@Mock` and `@InjectMocks`. No database or web server starts.
- Controller slice tests (`StudentControllerTest` and `AuthControllerTest`): Use `@WebMvcTest` and `MockMvc` with `SecurityConfig` and `JwtService` to verify JWT auth (`401`), JSON parsing, `@Valid` errors (`400`), `404`, `200`, `201`, and `204`.

Running Backend Tests
---------------------

```powershell
cd Day-01-Spring-REST
.\mvnw.cmd test
```

All 31 tests (`AuthControllerTest`: 3, `StudentControllerTest`: 16, `StudentServiceTest`: 12) run against H2 and test config in `Day-01-Spring-REST/src/test/resources/application.properties`.

Manual Testing with Swagger UI and Postman
------------------------------------------

1. Open `http://localhost:8082/swagger-ui/index.html`, call `POST /api/auth/login` to get a JWT, click Authorize, and test the student endpoints.
2. Or import `postman/Student-Management-API.postman_collection.json` into Postman.
