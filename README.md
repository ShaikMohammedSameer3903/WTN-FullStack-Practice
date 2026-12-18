# WTN-FullStack-Practice — Wipro TalentNext Full Stack Repository

A clean, non-duplicated, day-wise Wipro TalentNext practical repository featuring the **Student Management System** (**Java 21, Spring Boot 3.4, Spring Data JPA, Hibernate, MySQL, React 18, Vite, Axios, GSAP, JUnit 5, Mockito**).

## Repository Structure

```text
WTN-FullStack-Practice/
├── Day-01-Spring-REST/
│   ├── src/backend/student-management/   # Canonical Spring Boot REST API (Port 8082)
│   ├── screenshots/
│   └── README.md
├── Day-02-Spring-Data-JPA/
│   ├── src/database/                     # Canonical SQL scripts (studentdb.sql, sample-data.sql)
│   ├── screenshots/
│   └── README.md
├── Day-03-JPA-Advanced/
│   ├── src/SOURCE_INDEX.md               # References canonical backend without duplicate files
│   ├── screenshots/
│   └── README.md
├── Day-04-Exception-Handling/
│   ├── src/SOURCE_INDEX.md               # References canonical backend without duplicate files
│   ├── screenshots/
│   └── README.md
├── Day-05-Spring-Testing/
│   ├── src/SOURCE_INDEX.md               # References canonical tests without duplicate files
│   ├── screenshots/
│   └── README.md
├── Day-15-React-Components/
│   ├── src/frontend/student-management-ui/  # Canonical React + Vite Frontend (Port 5173)
│   ├── screenshots/
│   └── README.md
├── Day-24-TypeScript/                    # Blank placeholder ready for TypeScript labs
│   ├── src/
│   ├── screenshots/
│   └── README.md
├── Day-25-Angular-CLI/                   # Blank placeholder ready for Angular CLI labs
│   ├── src/
│   ├── screenshots/
│   └── README.md
├── documentation/
├── postman/
├── .gitignore
└── README.md
```

## Quick Start (Windows PowerShell)

### 1. Database Setup (Day 02)
Run `Day-02-Spring-Data-JPA/src/database/studentdb.sql` and `sample-data.sql` in **MySQL Workbench**.

### 2. Backend Setup (Day 01, Port `8082`)
```powershell
cd Day-01-Spring-REST\src\backend\student-management
# Copy .env.example to .env and set DB_PASSWORD & ADMIN_PASSWORD
.\mvnw.cmd spring-boot:run
```
- API: `http://localhost:8082/api/students`
- Swagger UI: `http://localhost:8082/swagger-ui/index.html`

### 3. Frontend Setup (Day 15, Port `5173`)
```powershell
cd Day-15-React-Components\src\frontend\student-management-ui
# Copy .env.example to .env
npm install
npm run dev
```
- App URL: `http://localhost:5173/login` (`admin` / `shaik` from `.env`)

### 4. Automated Tests (Day 05)
```powershell
cd Day-01-Spring-REST\src\backend\student-management
.\mvnw.cmd test -o
```

## Documentation & Postman
- [**Complete Interview, Viva & Code Explanation Guide**](documentation/COMPLETE_INTERVIEW_AND_CODE_GUIDE.md)
- [Viva Questions (52 Q&A)](documentation/VIVA_QUESTIONS.md)
- [Architecture](documentation/ARCHITECTURE.md) | [Database Design](documentation/DATABASE_DESIGN.md) | [API Docs](documentation/API_DOCUMENTATION.md)
- [Setup Guide](documentation/SETUP_GUIDE.md) | [Testing Guide](documentation/TESTING_GUIDE.md)
- [Postman Collection](postman/Student-Management-API.postman_collection.json)
