Day 04 - Exception Handling and API Validation
==============================================

Goal
----

Validate incoming student requests with Jakarta Bean Validation and handle errors in one place using custom exceptions and `@RestControllerAdvice`.

Topics Practiced
----------------

- Validation annotations (`@NotBlank`, `@Email`, `@NotNull`, `@Min`, `@Max`, `@Size`, `@Valid`)
- Custom exceptions (`StudentNotFoundException`, `DuplicateStudentException`)
- Global error handling (`@RestControllerAdvice`, `@ExceptionHandler`)
- Returning consistent status codes (`400`, `401`, `404`, `409`)

What You Need
-------------

- Backend running from `Day-01-Spring-REST/`

Tech Stack
----------

- Spring Boot Starter Validation (`jakarta.validation`)
- Spring Web (`@RestControllerAdvice`, `ResponseEntity`)

Folder Layout
-------------

```text
Day-04-Exception-Handling/
├── src/
│   └── SOURCE_INDEX.md
├── screenshots/
└── README.md
```

`SOURCE_INDEX.md` points directly to the files inside `Day-01-Spring-REST/`.

How It Works
------------

`StudentRequest.java` defines rules on every field (required name/department/email, max lengths, valid email format, and marks between 0 and 100). When `@Valid` fails in `StudentController`, Spring throws `MethodArgumentNotValidException`. `StudentService` also throws `DuplicateStudentException` for duplicate emails, `StudentNotFoundException` for missing IDs, and `IllegalArgumentException` for invalid page parameters.

`GlobalExceptionHandler` catches these exceptions (plus malformed JSON, invalid path parameter types, missing query params, and unknown routes) and returns a JSON payload with `timestamp`, `status`, `error`, `message`, and field-level `errors`.

Code Snippet
------------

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

`@RestControllerAdvice` lets us handle errors from every controller in one place instead of writing `try/catch` inside each endpoint.

How to Run
----------

```powershell
cd Day-01-Spring-REST
.\mvnw.cmd spring-boot:run
```

Log in via `POST /api/auth/login`, then test these cases with `Authorization: Bearer <token>`:
1. Send `POST /api/students` with an empty name, bad email, and `marks: 150` -> `400 Bad Request`.
2. Send `POST /api/students` twice with the same email -> `409 Conflict`.
3. Send `GET /api/students/999` -> `404 Not Found`.
4. Send `GET /api/students/abc` -> `400 Bad Request`.

Expected Output
---------------

Structured JSON error body with `timestamp`, `status`, `error`, `message`, and `errors` (for validation failures).

Screenshots
-----------

Save screenshots manually in `Day-04-Exception-Handling/screenshots/`:
- `01-validation-annotations-code.png` (`StudentRequest.java`)
- `02-global-exception-handler-code.png` (`GlobalExceptionHandler.java`)
- `03-validation-400-response.png` (Postman `400 Bad Request`)
- `04-duplicate-email-409-response.png` (Postman `409 Conflict`)
- `05-not-found-404-response.png` (Postman `404 Not Found`)

Notes From Today
----------------

- `@NotNull` only rejects `null`, `@NotEmpty` rejects `null` and `""`, and `@NotBlank` rejects whitespace too.
- A global exception handler keeps error responses predictable for the React frontend.
