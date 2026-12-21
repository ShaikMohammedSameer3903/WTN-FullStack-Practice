System Architecture
===================

The backend in `Day-01-Spring-REST/` uses a layered Spring Boot setup so each part has one clear job:

1. Security layer (`SecurityConfig`, `JwtAuthenticationFilter`, `JwtService`): Runs stateless JWT authentication on `/api/students/**`, handles `POST /api/auth/login` via `AuthController`, and allows Swagger UI and CORS preflight requests.
2. Controller layer (`StudentController`, `AuthController`): Accepts HTTP requests, runs `@Valid` on incoming DTOs, and returns `ResponseEntity` with exact status codes (`200`, `201`, `204`, `400`, `401`, `404`, `409`).
3. Service layer (`StudentService`): Holds business rules like duplicate email checks, throwing `StudentNotFoundException`, pagination and sorting (`PageRequest`, `Sort`), and calculating stats for `/api/students/stats`.
4. Mapper (`StudentMapper`): Converts between `StudentRequest` / `StudentResponse` DTOs and the `Student` entity so database entities are never exposed directly.
5. Repository layer (`StudentRepository`): Extends `JpaRepository<Student, Long>` for CRUD plus derived and aggregate queries (`existsByEmail`, `findByDepartment`, `findByStudentNameContainingIgnoreCase`, `findByMarksGreaterThan`, `findAverageMarks`, `countStudentsByDepartment`).
6. Exception layer (`GlobalExceptionHandler`): Uses `@RestControllerAdvice` and `@ExceptionHandler` to return clean JSON errors across all controllers.
7. Entity layer (`Student`): Maps the Java class to the `students` MySQL table with `@Entity`, `@Table`, `@Id`, `@GeneratedValue`, and `@Column`.

Why DTOs Are Used
-----------------

- Security: Stops clients from sending database-only fields or overwriting `studentId`.
- Validation: Keeps Jakarta validation annotations (`@NotBlank`, `@Email`, `@Min`, `@Max`, `@Size`) on `StudentRequest` instead of mixing them into the entity.
- Decoupling: Lets the API JSON contract change without having to rename table columns.
