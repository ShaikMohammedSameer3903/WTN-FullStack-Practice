# Faculty Evaluation & Viva Preparation (50+ Q&A)

## 2-Minute Project Introduction Script
> "Good morning/afternoon. My project is a full-stack **Student Management System** built using **Java 21, Spring Boot 3, MySQL 8, and React**. On the backend, I implemented a layered architecture with Controller, Service, Repository, Entity, DTOs, and a Global Exception Handler. Student data is persisted in a MySQL database named `studentdb` using Spring Data JPA and Hibernate. On the frontend, I built a responsive dashboard in React and Vite using Axios and React Router, allowing administrators to register, search, filter by department, update, and delete students with real-time validation."

## 5-Minute Live Demo Script
1. **Show MySQL Workbench**: Query `SELECT * FROM studentdb.students;` to show live database records.
2. **Show Swagger UI**: Open `http://localhost:8082/swagger-ui/index.html` and explain the REST endpoints.
3. **Show React Dashboard**: Open `http://localhost:5173`, point out Total Students, Average Marks, and Department Distribution.
4. **Register a Student**: Go to Add Student, submit invalid data first to show validation, then submit valid data.
5. **Search & Filter**: Search by name and filter by department on the Students page.
6. **Update & Delete**: Edit the newly created student's marks, save, and then delete the test record.

---

## Java (Q1–Q10)
1. **What is Java?** A platform-independent, object-oriented programming language that runs on the JVM ("Write Once, Run Anywhere").
2. **What is OOP?** Object-Oriented Programming organizes code around objects and classes using four pillars: Encapsulation, Inheritance, Polymorphism, and Abstraction.
3. **What is a class and an object?** A class is a blueprint (e.g., `Student`); an object is an instance of that blueprint in memory.
4. **What is encapsulation?** Wrapping data (fields) and methods together and restricting direct access using `private` fields with public getters/setters.
5. **What is inheritance?** A mechanism where one class acquires properties and methods of another using `extends` (e.g., `StudentNotFoundException extends RuntimeException`).
6. **What is an interface?** A contract defining method signatures without implementation (e.g., `StudentRepository extends JpaRepository`).
7. **What is polymorphism?** The ability of one interface or method to behave differently depending on the object or parameters (overloading and overriding).
8. **What is the difference between `==` and `.equals()`?** `==` compares memory references; `.equals()` compares object values/content.
9. **What is an exception?** An event that disrupts normal program flow. Checked exceptions are checked at compile time; unchecked (`RuntimeException`) occur at runtime.
10. **What is a Java Stream?** A functional API (`stream().map(...).toList()`) used to process collections cleanly, like converting `Student` entities to `StudentResponse` DTOs.

## Spring Boot (Q11–Q25)
11. **What is Spring Boot?** A framework built on Spring that simplifies creating production-ready applications with auto-configuration and an embedded Tomcat server.
12. **What is IoC (Inversion of Control)?** A design principle where the Spring container creates and manages object lifecycles instead of the programmer using `new`.
13. **What is Dependency Injection (DI)?** A pattern where Spring automatically supplies required dependencies (like `StudentRepository` into `StudentService`) via constructor injection.
14. **Why is constructor injection preferred over `@Autowired` field injection?** It makes dependencies explicit, immutable (`final`), and easy to unit test with Mockito.
15. **What is a REST API?** An architectural style using HTTP methods (`GET`, `POST`, `PUT`, `DELETE`) and JSON to exchange data between client and server.
16. **What is `@RestController`?** Combines `@Controller` and `@ResponseBody` so methods return JSON directly instead of HTML views.
17. **What is `@RequestMapping`?** Maps HTTP requests to controller classes or methods (e.g., `@RequestMapping("/api/students")`).
18. **What is `@RequestBody`?** Deserializes incoming JSON from the HTTP request body into a Java DTO (`StudentRequest`).
19. **What is `@PathVariable`?** Extracts a value from the URL path (e.g., `{id}` in `/api/students/{id}`).
20. **What is `@RequestParam`?** Extracts query parameters from the URL (e.g., `?name=Aarav` or `?page=0&size=10`).
21. **What is `@Valid`?** Triggers Jakarta Bean Validation annotations (`@NotBlank`, `@Email`, `@Min`, `@Max`) on the incoming DTO.
22. **What is `@Service`?** Marks a class as a Spring-managed business logic bean.
23. **What is `@RestControllerAdvice`?** A global interceptor for controllers that catches exceptions and formats consistent JSON error responses.
24. **What is CORS?** Cross-Origin Resource Sharing — a browser security rule. `CorsConfig` allows React (`localhost:5173`) to call Spring Boot (`localhost:8082`).
25. **What is Swagger / OpenAPI?** A tool (`springdoc-openapi`) that auto-generates interactive API documentation at `/swagger-ui/index.html`.

## Database, JPA & Hibernate (Q26–Q38)
26. **What is MySQL?** An open-source relational database management system (RDBMS) that stores data in tables using SQL.
27. **What is a Primary Key?** A column (`student_id`) that uniquely identifies every row in a table and cannot be `NULL`.
28. **What is a Unique Constraint?** Ensures no two rows share the same value in a column (e.g., `email` in `students`).
29. **What is a Foreign Key?** A column in one table that references the Primary Key of another table to link them.
30. **What is JPA?** Jakarta Persistence API — a specification for mapping Java objects to relational database tables.
31. **What is Hibernate?** The default ORM (Object-Relational Mapping) implementation of JPA used by Spring Boot.
32. **What is `@Entity`?** Marks a Java class (`Student`) as a database table.
33. **What is `@Id` and `@GeneratedValue`?** `@Id` marks the primary key; `@GeneratedValue(strategy = GenerationType.IDENTITY)` delegates auto-increment to MySQL.
34. **What is `JpaRepository`?** A Spring Data interface providing built-in CRUD, pagination, and sorting methods without writing SQL.
35. **How do derived query methods work?** Spring Data JPA parses method names like `findByStudentNameContainingIgnoreCase` and automatically generates the SQL `LIKE` query.
36. **Why use DTOs instead of returning Entities directly?** DTOs hide internal table structure, prevent over-posting, and separate validation from persistence.
37. **Why use `ddl-auto=update` only in dev?** In production, `update` can fail or cause data loss; `validate` with Flyway/Liquibase is safer.
38. **Why use environment variables for DB passwords?** To prevent leaking credentials in GitHub repositories.

## React & Frontend (Q39–Q47)
39. **What is React?** A JavaScript library for building component-based user interfaces.
40. **What is JSX?** JavaScript XML — syntax that lets us write HTML-like markup inside JavaScript.
41. **What are Components?** Reusable UI building blocks (e.g., `StudentTable`, `StudentForm`).
42. **What are Props?** Read-only inputs passed from a parent component to a child component.
43. **What is State?** Mutable data managed inside a component that triggers a re-render when updated.
44. **What is `useState`?** A React Hook for storing and updating component state.
45. **What is `useEffect`?** A React Hook for side effects like fetching students from the API when a page loads.
46. **What is `useRef`?** A React Hook used here to auto-focus the student name input field.
47. **What is Axios?** A promise-based HTTP client used in `studentService.js` to call Spring Boot REST APIs.

## Project-Specific (Q48–Q52)
48. **Walk through student registration.** React `StudentForm` validates inputs -> `studentService.createStudent` sends `POST /api/students` -> `StudentController` validates with `@Valid` -> `StudentService` checks duplicate email -> `StudentRepository.save()` persists to MySQL -> returns `201 Created`.
49. **How do you handle a non-existent student ID?** `StudentService` throws `StudentNotFoundException`, and `GlobalExceptionHandler` returns `404 Not Found` with a JSON error message.
50. **How do you handle duplicate emails?** `StudentService` calls `existsByEmail()`, throws `DuplicateStudentException`, and `GlobalExceptionHandler` returns `409 Conflict`.
51. **How does pagination work?** `StudentController` accepts `page`, `size`, `sortBy`, `sortDir` and passes `PageRequest` to `studentRepository.findAll(pageable)`.
52. **What is the difference between `StudentServiceTest` and `StudentControllerTest`?** `StudentServiceTest` mocks the repository with Mockito to test business logic; `StudentControllerTest` uses `MockMvc` to test HTTP endpoints and status codes.
