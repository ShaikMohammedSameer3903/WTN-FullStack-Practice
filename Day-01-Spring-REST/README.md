Day 01 - Spring REST API Fundamentals
=====================================

Goal
----

Build the Spring Boot REST backend for the Student Management System on port 8082. It handles student CRUD, search, department filtering, marks filtering, dashboard stats (`GET /api/students/stats`), JWT login, and Swagger UI.

Topics Practiced
----------------

- REST controllers and HTTP status codes (`GET`, `POST`, `PUT`, `DELETE`)
- Layered structure (`Controller -> Service -> Repository -> Entity`)
- DTOs (`StudentRequest`, `StudentResponse`, `StudentStatsResponse`, `LoginRequest`, `LoginResponse`)
- Stateless Spring Security with JWT (`Authorization: Bearer <token>`) on `/api/students/**`
- CORS setup (`CorsConfig`) so the React app on port 5173 can talk to port 8082
- Reading config and secrets from `.env` instead of hardcoding them

What You Need
-------------

- Java 21 (`java -version`)
- MySQL 8 or 9 running on `localhost:3306` with `studentdb` created
- Postman or Swagger UI for testing

Tech Stack
----------

- Java 21 and Spring Boot 3.4.3 (`web`, `data-jpa`, `validation`, `security`)
- JJWT 0.12.6 for signing and verifying JWT tokens
- Springdoc OpenAPI / Swagger UI 2.8.4
- Maven Wrapper (`mvnw.cmd`) and MySQL Connector/J

Folder Layout
-------------

```text
Day-01-Spring-REST/
├── .env.example
├── mvnw
├── mvnw.cmd
├── pom.xml
├── src/
│   ├── main/
│   │   ├── java/com/wipro/studentmanagement/
│   │   │   ├── StudentManagementApplication.java
│   │   │   ├── config/
│   │   │   │   ├── CorsConfig.java
│   │   │   │   └── SecurityConfig.java
│   │   │   ├── controller/
│   │   │   │   ├── AuthController.java
│   │   │   │   └── StudentController.java
│   │   │   ├── dto/
│   │   │   ├── entity/Student.java
│   │   │   ├── exception/
│   │   │   ├── mapper/StudentMapper.java
│   │   │   ├── repository/StudentRepository.java
│   │   │   ├── security/
│   │   │   │   ├── JwtAuthenticationFilter.java
│   │   │   │   └── JwtService.java
│   │   │   └── service/StudentService.java
│   │   └── resources/
│   │       ├── application.properties
│   │       └── application-example.properties
│   └── test/
│       ├── java/com/wipro/studentmanagement/
│       │   ├── controller/AuthControllerTest.java
│       │   ├── controller/StudentControllerTest.java
│       │   └── service/StudentServiceTest.java
│       └── resources/application.properties
├── screenshots/
│   ├── 02-spring-boot-swagger-ui.png
│   └── 04-api-students-json.png
└── README.md
```

How It Works
------------

`StudentManagementApplication` starts Tomcat on port 8082 and registers the `bearerAuth` OpenAPI scheme for Swagger. `AuthController` exposes `POST /api/auth/login`, checks the admin credentials from `.env`, and returns a signed JWT from `JwtService`.

`SecurityConfig` keeps sessions stateless and checks every request to `/api/students/**` using `JwtAuthenticationFilter`. Without a valid Bearer token, the server returns `401 Unauthorized` JSON. Login and Swagger routes stay open, and `CorsConfig` allows requests from `http://localhost:5173`.

`StudentController` exposes all `/api/students` routes, including `GET /api/students/stats`, which returns `{ totalStudents, averageMarks, departmentCounts }`.

Code Snippet
------------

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

- `@RestController` tells Spring to serialize return values directly as JSON.
- `@RequestMapping("/api/students")` sets the base path for the controller.
- `@Valid @RequestBody` maps the JSON body into `StudentRequest` and runs validation rules before the method executes.

How to Run
----------

First copy `.env.example` to `.env` inside `Day-01-Spring-REST/` and set `DB_PASSWORD`, `ADMIN_PASSWORD`, and `JWT_SECRET`.

```powershell
cd Day-01-Spring-REST
.\mvnw.cmd spring-boot:run
```

Useful URLs:
- Students API: `http://localhost:8082/api/students` (requires `Authorization: Bearer <token>`)
- Stats API: `http://localhost:8082/api/students/stats` (requires `Authorization: Bearer <token>`)
- Login API: `POST http://localhost:8082/api/auth/login`
- Swagger UI: `http://localhost:8082/swagger-ui/index.html`

What Happens When It Runs
-------------------------

- Tomcat starts on port 8082 and connects to MySQL `studentdb`.
- Calling `GET /api/students` without a token returns `401 Unauthorized`.
- Calling `POST /api/auth/login` with valid credentials returns a JWT `token`.
- Passing `Authorization: Bearer <token>` on `/api/students` and `/api/students/stats` returns `200 OK` JSON.
- In Swagger UI, click Authorize and paste the JWT token to test protected endpoints.

Screenshots
-----------

![Swagger UI Running](screenshots/02-spring-boot-swagger-ui.png)

![GET /api/students JSON Output](screenshots/04-api-students-json.png)

Screenshots still to take manually into `Day-01-Spring-REST/screenshots/`:
- `01-project-structure.png` (Explorer view of `Day-01-Spring-REST`)
- `03-rest-controller-code.png` (`StudentController.java`)
- `05-postman-post-request.png` (`POST /api/students` returning `201`)
- `06-postman-put-request.png` (`PUT /api/students/{id}` returning `200`)
- `07-postman-delete-request.png` (`DELETE /api/students/{id}` returning `204`)
- `08-mysql-database-output.png` (MySQL Workbench table output)

Notes From Today
----------------

- Splitting Controller, Service, Repository, and DTOs keeps HTTP logic separate from database logic.
- Keeping passwords and JWT keys in `.env` stops secrets from getting committed to Git.
- Returning exact HTTP codes (`201`, `204`, `400`, `401`, `404`, `409`) makes frontend error handling much easier.
