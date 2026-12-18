# Day 04 — Exception Handling & REST API Validation

## Objective
Enforce input validation on student requests using Jakarta Bean Validation and handle errors globally using custom exceptions and `@RestControllerAdvice`.

## Concepts Covered
- Jakarta Bean Validation (`@NotBlank`, `@Email`, `@NotNull`, `@Min`, `@Max`, `@Valid`)
- Custom runtime exceptions (`StudentNotFoundException`, `DuplicateStudentException`)
- Global exception interception (`@RestControllerAdvice`, `@ExceptionHandler`)
- Consistent HTTP error status codes (`400 Bad Request`, `404 Not Found`, `409 Conflict`)

## Prerequisites
- Day 01 backend running (`Day-01-Spring-REST/src/backend/student-management`)

## Technologies Used
- Spring Boot Starter Validation (`jakarta.validation`)
- Spring Web (`@RestControllerAdvice`, `ResponseEntity`)

## Folder Structure
```text
Day-04-Exception-Handling/
├── src/
│   └── SOURCE_INDEX.md   # Points to canonical files in Day-01-Spring-REST/src/backend/student-management
├── screenshots/
└── README.md
```

## Implementation Explanation
`StudentRequest.java` declares validation constraints on every field. When `@Valid` fails in `StudentController`, Spring throws `MethodArgumentNotValidException`. `StudentService` also throws `DuplicateStudentException` when an email already exists and `StudentNotFoundException` when an ID is missing. `GlobalExceptionHandler` catches all of these centrally and returns structured JSON with `timestamp`, `status`, `error`, `message`, and field-level `errors`.

## Important Code Explanation
```java
@RestControllerAdvice
public class GlobalExceptionHandler {
    @ExceptionHandler(StudentNotFoundException.class)
    public ResponseEntity<Map<String, Object>> handleStudentNotFound(StudentNotFoundException ex) {
        return buildErrorResponse(HttpStatus.NOT_FOUND, ex.getMessage(), null);
    }

    @ExceptionHandler(DuplicateStudentException.class)
    public ResponseEntity<Map<String, Object>> handleDuplicateStudent(DuplicateStudentException ex) {
        return buildErrorResponse(HttpStatus.CONFLICT, ex.getMessage(), null);
    }
}
```
- `@RestControllerAdvice`: Intercepts exceptions across all controllers in one place instead of duplicating `try/catch` blocks.

## Execution Steps
```powershell
cd Day-01-Spring-REST\src\backend\student-management
.\mvnw.cmd spring-boot:run
```
Test error cases in Postman:
1. Send `POST /api/students` with empty name, invalid email, and `marks: 150` → returns `400 Bad Request`.
2. Send `POST /api/students` twice with the same email → returns `409 Conflict`.
3. Send `GET /api/students/999` → returns `404 Not Found`.

## Expected Output
Structured JSON error payload containing `timestamp`, `status`, `error`, `message`, and `errors` map for invalid fields.

## Screenshots
*(No screenshots captured yet for Day 04. Capture the following manually into `Day-04-Exception-Handling/screenshots/`:)*
- `01-validation-annotations-code.png` — `StudentRequest.java` annotations
- `02-global-exception-handler-code.png` — `GlobalExceptionHandler.java`
- `03-validation-400-response.png` — Postman `400 Bad Request` response
- `04-duplicate-email-409-response.png` — Postman `409 Conflict` response
- `05-not-found-404-response.png` — Postman `404 Not Found` response

## What I Learned
- The difference between `@NotNull`, `@NotEmpty`, and `@NotBlank`.
- How `@RestControllerAdvice` guarantees uniform error responses across an entire API.

## GitHub Submission Details
- **Repository:** `https://github.com/ShaikMohammedSameer3903/wtn_fullstack-practice_klu`
- **Branch:** `main`
- **Suggested Commit:** `Day 04: Complete Exception Handling practical with screenshots`
