WTN-FullStack-Practice
======================

My Wipro TalentNext full-stack practice repo built around a Student Management System using Java 21, Spring Boot 3.4.3, Spring Security (JWT), Spring Data JPA, Hibernate, MySQL, React 18, Vite, Axios, GSAP, JUnit 5, and Mockito.

Repository Layout
-----------------

```text
WTN-FullStack-Practice/
├── Day-01-Spring-REST/          Spring Boot REST API and JWT auth (port 8082)
│   ├── pom.xml
│   ├── mvnw.cmd
│   ├── .env.example
│   ├── src/
│   │   ├── main/
│   │   └── test/
│   ├── screenshots/
│   └── README.md
├── Day-02-Spring-Data-JPA/      MySQL schema, seed data, and practice queries
│   ├── src/
│   │   ├── studentdb.sql
│   │   ├── sample-data.sql
│   │   └── practice-queries.sql
│   ├── screenshots/
│   └── README.md
├── Day-03-JPA-Advanced/         Pagination, sorting, and search notes
│   ├── src/SOURCE_INDEX.md
│   ├── screenshots/
│   └── README.md
├── Day-04-Exception-Handling/   Validation and global error handling notes
│   ├── src/SOURCE_INDEX.md
│   ├── screenshots/
│   └── README.md
├── Day-05-Spring-Testing/       JUnit 5, Mockito, and MockMvc test notes
│   ├── src/SOURCE_INDEX.md
│   ├── screenshots/
│   └── README.md
├── Day-15-React-Components/     React + Vite frontend (port 5173)
│   ├── package.json
│   ├── index.html
│   ├── vite.config.js
│   ├── .env.example
│   ├── src/
│   ├── screenshots/
│   └── README.md
├── Day-24-TypeScript/           TypeScript notes and viva prep
│   ├── src/
│   ├── screenshots/
│   └── README.md
├── Day-25-Angular-CLI/          Angular CLI notes and viva prep
│   ├── src/
│   ├── screenshots/
│   └── README.md
├── documentation/               Guides, API docs, architecture, and viva Q&A
├── postman/                     Postman collection for testing APIs
├── .gitignore
└── README.md
```

Quick Start (Windows PowerShell)
--------------------------------

1. Database setup (Day 02)

Run `Day-02-Spring-Data-JPA/src/studentdb.sql` and `Day-02-Spring-Data-JPA/src/sample-data.sql` in MySQL Workbench. Use `Day-02-Spring-Data-JPA/src/practice-queries.sql` if you want to try manual update and delete queries.

2. Backend setup (Day 01, port 8082)

Copy `.env.example` to `.env` inside `Day-01-Spring-REST/` and fill in `DB_PASSWORD`, `ADMIN_PASSWORD`, and `JWT_SECRET`. Then start the server:

```powershell
cd Day-01-Spring-REST
.\mvnw.cmd spring-boot:run
```

Backend URLs:
- API base: `http://localhost:8082/api/students`
- Login endpoint: `POST http://localhost:8082/api/auth/login`
- Stats endpoint: `GET http://localhost:8082/api/students/stats`
- Swagger UI: `http://localhost:8082/swagger-ui/index.html`

3. Frontend setup (Day 15, port 5173)

Copy `.env.example` to `.env` inside `Day-15-React-Components/` and start Vite:

```powershell
cd Day-15-React-Components
npm install
npm run dev
```

Open `http://localhost:5173/login` and sign in using the `ADMIN_USERNAME` and `ADMIN_PASSWORD` from `Day-01-Spring-REST/.env`.

4. Automated tests (Day 05)

```powershell
cd Day-01-Spring-REST
.\mvnw.cmd test
```

Study Guides and Documentation
------------------------------

- [Complete Interview and Code Guide](documentation/COMPLETE_INTERVIEW_AND_CODE_GUIDE.md)
- [Viva Questions](documentation/VIVA_QUESTIONS.md)
- [Project Overview](documentation/PROJECT_OVERVIEW.md)
- [Architecture](documentation/ARCHITECTURE.md)
- [Database Design](documentation/DATABASE_DESIGN.md)
- [API Documentation](documentation/API_DOCUMENTATION.md)
- [Setup Guide](documentation/SETUP_GUIDE.md)
- [Testing Guide](documentation/TESTING_GUIDE.md)
- [Postman Collection](postman/Student-Management-API.postman_collection.json)
