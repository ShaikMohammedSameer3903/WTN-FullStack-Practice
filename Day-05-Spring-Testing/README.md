Day 05 - Spring Testing and Mocking
====================================

Goal
----

Test the backend business logic, JWT security, and REST endpoints using JUnit 5, Mockito, and Spring MockMvc without needing a live MySQL server.

Topics Practiced
----------------

- Unit tests vs controller slice tests
- Mockito annotations (`@Mock`, `@InjectMocks`, `@MockitoBean`)
- Stubbing and verification (`when(...).thenReturn(...)`, `verify(...)`, `never()`)
- `@WebMvcTest` and `MockMvc` for checking HTTP status codes, JWT auth, and JSON fields

What You Need
-------------

- Java 21
- Maven Wrapper (`mvnw.cmd`) inside `Day-01-Spring-REST/`

Tech Stack
----------

- JUnit 5 (Jupiter)
- Mockito
- Spring Boot Test (`@WebMvcTest`, `MockMvc`) and Spring Security Test

Folder Layout
-------------

```text
Day-05-Spring-Testing/
├── src/
│   └── SOURCE_INDEX.md
├── screenshots/
└── README.md
```

`SOURCE_INDEX.md` points directly to the test files inside `Day-01-Spring-REST/src/test/`.

How It Works
------------

- `StudentServiceTest.java` (12 unit tests) uses `@ExtendWith(MockitoExtension.class)` with mocked `StudentRepository` and `StudentMapper` to test student creation, duplicate email errors, pagination and sort field bounds, stats calculation, lookup by ID, updates, deletion, and 8-semester CGPA calculation.
- `StudentControllerTest.java` (16 slice tests) uses `@WebMvcTest(StudentController.class)` and `MockMvc` with `SecurityConfig` and `JwtService` imported to verify `401` when no token is sent, `201`, `400` validation (including max 8 semesters), sort field, and malformed JSON errors, `200` list and `/stats`, `404`, and `204`.
- `AuthControllerTest.java` (3 slice tests) checks `POST /api/auth/login` returning a JWT on valid credentials, `401` on invalid credentials, and `400` on blank fields.

Code Snippet
------------

```java
@Test
void createStudent_DuplicateEmail_ThrowsException() {
    when(studentRepository.existsByEmail("aarav@wipro.edu")).thenReturn(true);

    assertThrows(DuplicateStudentException.class, () -> studentService.createStudent(request));
    verify(studentRepository, never()).save(any());
}
```

- `when(...).thenReturn(true)` simulates an existing email without touching MySQL.
- `verify(..., never()).save(any())` confirms `save()` is never called when a duplicate is found.

How to Run
----------

```powershell
cd Day-01-Spring-REST
.\mvnw.cmd test
```

Expected Output
---------------

```text
Tests run: 3, Failures: 0, Errors: 0, Skipped: 0 -- AuthControllerTest
Tests run: 16, Failures: 0, Errors: 0, Skipped: 0 -- StudentControllerTest
Tests run: 12, Failures: 0, Errors: 0, Skipped: 0 -- StudentServiceTest
Tests run: 31, Failures: 0, Errors: 0, Skipped: 0
BUILD SUCCESS
```

Screenshots
-----------

Save screenshots manually in `Day-05-Spring-Testing/screenshots/`:
- `01-junit-test-code.png` (`StudentServiceTest.java`)
- `02-mockito-test-code.png` (`StudentControllerTest.java`)
- `03-maven-test-execution.png` (Running `.\mvnw.cmd test` in PowerShell)
- `04-test-results.png` (`Tests run: 25, Failures: 0` build summary)

Notes From Today
----------------

- Constructor injection makes it easy to pass mock repositories into `StudentService` during unit tests.
- `@Mock` unit tests run in milliseconds, while `@WebMvcTest` checks HTTP routes, validation, and security filters together.
