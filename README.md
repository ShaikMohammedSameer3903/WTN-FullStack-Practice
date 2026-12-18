# Student Management System — Wipro TalentNext Full Stack Project

A full-stack **Student Management System** built with **Java 21, Spring Boot 3, Spring Data JPA, Hibernate, MySQL 8, React 18, and Vite**.

## Technology Stack

- **Backend:** Java 21, Spring Boot 3.4, Spring Web, Spring Data JPA, Hibernate, Jakarta Validation, Springdoc OpenAPI (Swagger), JUnit 5, Mockito
- **Database:** MySQL 8 (`studentdb`)
- **Frontend:** React 18, Vite, React Router, Axios, CSS3

## Architecture

```
React UI (http://localhost:5173)
   │  Axios HTTP/JSON
   ▼
StudentController (/api/students)
   │  @Valid StudentRequest DTO
   ▼
StudentService (Business Logic, Duplicate Email Check, Pagination)
   │  StudentMapper (DTO <-> Entity)
   ▼
StudentRepository (Spring Data JPA)
   │  Hibernate ORM
   ▼
MySQL 8 (studentdb.students)
```

## Quick Start (Windows PowerShell)

### 1. Database Setup
Run `database/studentdb.sql` and optionally `database/sample-data.sql` in **MySQL Workbench**.

### 2. Backend Setup
```powershell
cd backend\student-management
$env:DB_PASSWORD="your_mysql_password"
.\mvnw.cmd spring-boot:run
```
- API Base URL: `http://localhost:8082/api/students`
- Swagger UI: `http://localhost:8082/swagger-ui/index.html`

### 3. Frontend Setup
```powershell
cd frontend\student-management-ui
npm install
npm run dev
```
- Frontend URL: `http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/students` | Register a new student (`201 Created`) |
| `GET` | `/api/students` | List students with pagination & sorting (`200 OK`) |
| `GET` | `/api/students/{id}` | Get student by ID (`200 OK` / `404 Not Found`) |
| `PUT` | `/api/students/{id}` | Update student (`200 OK` / `404` / `409`) |
| `DELETE` | `/api/students/{id}` | Delete student (`204 No Content`) |
| `GET` | `/api/students/search?name=...` | Search by name |
| `GET` | `/api/students/department/{dept}` | Filter by department |
| `GET` | `/api/students/marks-greater-than?marks=80` | Filter by marks |

## Testing

```powershell
cd backend\student-management
.\mvnw.cmd test
```

## GitHub Submission

```powershell
git init
git add .
git commit -m "Initial Student Management System"
git branch -M main
git remote add origin YOUR_REPOSITORY_URL
git push -u origin main
```

## Documentation

- [**Complete Interview, Viva & Code Explanation Guide (Start Here!)**](documentation/COMPLETE_INTERVIEW_AND_CODE_GUIDE.md)
- [Project Overview](documentation/PROJECT_OVERVIEW.md)
- [Architecture](documentation/ARCHITECTURE.md)
- [Database Design](documentation/DATABASE_DESIGN.md)
- [API Documentation](documentation/API_DOCUMENTATION.md)
- [Setup Guide](documentation/SETUP_GUIDE.md)
- [Testing Guide](documentation/TESTING_GUIDE.md)
- [Viva Questions (50+ Q&A)](documentation/VIVA_QUESTIONS.md)
