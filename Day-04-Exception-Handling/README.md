# Day 04 — Exception Handling & REST API Validation

## Objective
Validate incoming student payloads with Jakarta Bean Validation and handle errors globally using `@RestControllerAdvice`.

## Files in `src/` (Synced with `backend/student-management`)
- `exception/StudentNotFoundException.java` — Thrown when ID is missing (`404 Not Found`)
- `exception/DuplicateStudentException.java` — Thrown on duplicate email (`409 Conflict`)
- `exception/GlobalExceptionHandler.java` — `@RestControllerAdvice` + `@ExceptionHandler` returning structured JSON for `400`, `404`, `409`, and `500`
- `dto/StudentRequest.java` — `@NotBlank`, `@Email`, `@NotNull`, `@Min(0)`, `@Max(100)` validated by `@Valid` in `StudentController`
