# Day 05 — Spring Testing & Mocking (JUnit 5, Mockito & MockMvc)

## Objective
Verify business logic and REST API endpoints automatically using **JUnit 5**, **Mockito**, and **Spring MockMvc** without depending on a live MySQL server.

## Concepts Covered
- Unit testing vs Integration / Controller slice testing
- Mockito annotations (`@Mock`, `@InjectMocks`, `@MockitoBean`)
- Stubbing & verification (`when(...).thenReturn(...)`, `verify(...)`, `never()`)
- `@WebMvcTest` and `MockMvc` for testing HTTP status codes and JSON responses

## Prerequisites
- Java 21 LTS
- Maven Wrapper (`mvnw.cmd`) in `Day-01-Spring-REST/src/backend/student-management`

## Technologies Used
- JUnit 5 (Jupiter)
- Mockito
- Spring Boot Test (`@WebMvcTest`, `MockMvc`)

## Folder Structure
```text
Day-05-Spring-Testing/
├── src/
│   └── SOURCE_INDEX.md   # Points to canonical test files in Day-01-Spring-REST/src/backend/student-management/src/test
├── screenshots/
└── README.md
```

## Implementation Explanation
- `StudentServiceTest.java` (7 unit tests): Uses `@ExtendWith(MockitoExtension.class)` with mocked `StudentRepository` and `StudentMapper` to test `createStudent` (success & duplicate email), `getStudentById` (success & not found), `updateStudent`, and `deleteStudent` (success & not found).
- `StudentControllerTest.java` (5 slice tests): Uses `@WebMvcTest(StudentController.class)` and `MockMvc` to verify `POST /api/students` (`201 Created` & `400 Bad Request`), `GET /api/students` (`200 OK`), `GET /api/students/99` (`404 Not Found`), and `DELETE /api/students/1` (`204 No Content`).

## Important Code Explanation
```java
@Test
void createStudent_DuplicateEmail_ThrowsException() {
    when(studentRepository.existsByEmail("aarav@wipro.edu")).thenReturn(true);

    assertThrows(DuplicateStudentException.class, () -> studentService.createStudent(request));
    verify(studentRepository, never()).save(any());
}
```
- `when(...).thenReturn(true)`: Simulates an existing email in the database without hitting MySQL.
- `verify(..., never()).save(any())`: Proves no duplicate record is ever saved.

## Execution Steps
```powershell
cd Day-01-Spring-REST\src\backend\student-management
.\mvnw.cmd test -o
```

## Expected Output
```text
Tests run: 5, Failures: 0, Errors: 0, Skipped: 0 -- StudentControllerTest
Tests run: 7, Failures: 0, Errors: 0, Skipped: 0 -- StudentServiceTest
Tests run: 12, Failures: 0, Errors: 0, Skipped: 0
BUILD SUCCESS
```

## Screenshots
*(No screenshots captured yet for Day 05. Capture the following manually into `Day-05-Spring-Testing/screenshots/`:)*
- `01-junit-test-code.png` — `StudentServiceTest.java` in editor
- `02-mockito-test-code.png` — `StudentControllerTest.java` (`MockMvc`) in editor
- `03-maven-test-execution.png` — Running `.\mvnw.cmd test -o` in PowerShell
- `04-test-results.png` — `Tests run: 12, Failures: 0` `BUILD SUCCESS` summary

## What I Learned
- Why constructor injection makes classes trivial to unit test with Mockito.
- The difference between fast isolated `@Mock` unit tests and HTTP-layer `@WebMvcTest` tests.

## GitHub Submission Details
- **Repository:** `https://github.com/ShaikMohammedSameer3903/wtn_fullstack-practice_klu`
- **Branch:** `main`
- **Suggested Commit:** `Day 05: Complete Spring Testing practical with screenshots`
