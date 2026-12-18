# Source Reference — Day 04: Exception Handling & REST API Validation

To keep a single canonical backend without duplicate Java code, all source files for Day 04 live inside [`Day-01-Spring-REST/src/backend/student-management/`](../../Day-01-Spring-REST/src/backend/student-management/):

- `src/main/java/com/wipro/studentmanagement/exception/StudentNotFoundException.java`
- `src/main/java/com/wipro/studentmanagement/exception/DuplicateStudentException.java`
- `src/main/java/com/wipro/studentmanagement/exception/GlobalExceptionHandler.java` (`@RestControllerAdvice` + `@ExceptionHandler`)
- `src/main/java/com/wipro/studentmanagement/dto/StudentRequest.java` (`@NotBlank`, `@Email`, `@NotNull`, `@Min`, `@Max` with `@Valid`)
