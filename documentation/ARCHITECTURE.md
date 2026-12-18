# System Architecture

The backend follows a **layered Spring Boot architecture**, separating concerns so each layer has a single responsibility:

1. **Controller Layer (`StudentController`)**: Receives HTTP requests, validates `@RequestBody` with `@Valid`, and returns `ResponseEntity` with proper HTTP status codes (`200`, `201`, `204`, `400`, `404`, `409`).
2. **Service Layer (`StudentService`)**: Contains business logic — checking for duplicate emails, throwing `StudentNotFoundException`, handling pagination/sorting (`PageRequest`, `Sort`).
3. **Mapper (`StudentMapper`)**: Converts between `StudentRequest`/`StudentResponse` DTOs and the `Student` JPA entity so database entities are never exposed directly in APIs.
4. **Repository Layer (`StudentRepository`)**: Extends `JpaRepository<Student, Long>` to provide CRUD operations and derived query methods (`existsByEmail`, `findByDepartment`, `findByStudentNameContainingIgnoreCase`, `findByMarksGreaterThan`).
5. **Exception Layer (`GlobalExceptionHandler`)**: Uses `@RestControllerAdvice` and `@ExceptionHandler` to return uniform JSON error responses.
6. **Entity Layer (`Student`)**: Maps the Java class to the `students` MySQL table using `@Entity`, `@Table`, `@Id`, `@GeneratedValue`, and `@Column`.

## Why DTOs Are Used
- **Security**: Prevents exposing internal database fields or allowing mass-assignment attacks.
- **Validation**: `StudentRequest` holds input validation rules (`@NotBlank`, `@Email`, `@Min`, `@Max`), keeping the JPA entity clean.
- **Decoupling**: API contracts (`StudentResponse`) can evolve independently of database columns.
