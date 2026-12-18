# Day 01 — Spring REST API Fundamentals

## Objective
Build and run the canonical Spring Boot RESTful backend for the **Student Management System**, exposing CRUD, authentication, search, department filter, marks filter, and Swagger OpenAPI endpoints on port `8082`.

## Concepts Covered
- RESTful architecture and HTTP methods (`GET`, `POST`, `PUT`, `DELETE`)
- Layered Spring Boot structure (`Controller` → `Service` → `Repository` → `Entity`)
- DTO pattern (`StudentRequest`, `StudentResponse`, `LoginRequest`, `LoginResponse`)
- Cross-Origin Resource Sharing (`CorsConfig`) for React integration
- Environment-based configuration via `.env` (no hardcoded secrets)

## Prerequisites
- Java 21 LTS (`java -version`)
- MySQL 8/9 running on `localhost:3306` with `studentdb` created
- Postman or Swagger UI for API testing

## Technologies Used
- Java 21
- Spring Boot 3.4.3 (`spring-boot-starter-web`, `spring-boot-starter-data-jpa`, `spring-boot-starter-validation`)
- Springdoc OpenAPI / Swagger UI (`2.8.4`)
- Maven Wrapper (`mvnw.cmd`)
- MySQL Connector/J

## Folder Structure
```text
Day-01-Spring-REST/
├── src/
│   └── backend/
│       └── student-management/
│           ├── .env.example
│           ├── mvnw.cmd
│           ├── pom.xml
│           └── src/
│               ├── main/java/com/wipro/studentmanagement/
│               │   ├── StudentManagementApplication.java
│               │   ├── config/CorsConfig.java
│               │   ├── controller/
│               │   │   ├── AuthController.java
│               │   │   └── StudentController.java
│               │   ├── dto/
│               │   ├── entity/Student.java
│               │   ├── exception/
│               │   ├── mapper/StudentMapper.java
│               │   ├── repository/StudentRepository.java
│               │   └── service/StudentService.java
│               └── main/resources/
│                   ├── application.properties
│                   └── application-example.properties
├── screenshots/
│   ├── 02-spring-boot-swagger-ui.png
│   └── 04-api-students-json.png
└── README.md
```

## Implementation Explanation
`StudentManagementApplication.java` boots the embedded Tomcat server on port `8082` (configured in `.env` and `application.properties`). `StudentController` handles all `/api/students` endpoints and returns proper HTTP status codes (`200 OK`, `201 Created`, `204 No Content`, `400 Bad Request`, `404 Not Found`, `409 Conflict`). `AuthController` provides `/api/auth/login` reading admin credentials from `.env`. `CorsConfig` permits requests from the React frontend (`http://localhost:5173`).

## Important Code Explanation
```java
@RestController
@RequestMapping("/api/students")
public class StudentController {
    @PostMapping
    public ResponseEntity<StudentResponse> createStudent(@Valid @RequestBody StudentRequest request) {
        StudentResponse created = studentService.createStudent(request);
        return new ResponseEntity<>(created, HttpStatus.CREATED);
    }
}
```
- `@RestController`: Marks the class as a REST controller returning JSON responses.
- `@RequestMapping("/api/students")`: Base URL path for all student endpoints.
- `@Valid @RequestBody`: Deserializes incoming JSON into `StudentRequest` and enforces Bean Validation rules before executing the method.

## Execution Steps
```powershell
cd Day-01-Spring-REST\src\backend\student-management
# Create .env from .env.example and set DB_PASSWORD=shaik
.\mvnw.cmd spring-boot:run
```
- REST API Base URL: `http://localhost:8082/api/students`
- Swagger UI: `http://localhost:8082/swagger-ui/index.html`

## Expected Output
- Tomcat starts cleanly on port `8082` and connects to MySQL `studentdb`.
- `GET http://localhost:8082/api/students` returns paginated student records in JSON.
- Swagger UI lists both `Authentication` and `Students` endpoints.

## Screenshots

![Swagger UI Running](screenshots/02-spring-boot-swagger-ui.png)

![GET /api/students JSON Output](screenshots/04-api-students-json.png)

### Remaining Screenshots to Capture Manually
- `01-project-structure.png` — IDE/Explorer view of `Day-01-Spring-REST/src/backend/student-management`
- `03-rest-controller-code.png` — `StudentController.java` in editor
- `05-postman-post-request.png` — Postman `POST /api/students` returning `201 Created`
- `06-postman-put-request.png` — Postman `PUT /api/students/{id}` returning `200 OK`
- `07-postman-delete-request.png` — Postman `DELETE /api/students/{id}` returning `204 No Content`
- `08-mysql-database-output.png` — MySQL Workbench query output

## What I Learned
- How Spring Boot structures REST APIs with Controllers, Services, Repositories, and DTOs.
- How HTTP status codes communicate success and failure cleanly to frontend clients.
- Why `.env` keeps database passwords and port numbers configurable without touching code.

## GitHub Submission Details
- **Repository:** `https://github.com/ShaikMohammedSameer3903/wtn_fullstack-practice_klu`
- **Branch:** `main`
- **Suggested Commit:** `Day 01: Complete Spring REST practical with screenshots`
