# Day 02 — Spring Data JPA & MySQL Connectivity

## Objective
Design the `studentdb` MySQL database schema, populate sample student records, and connect the Spring Boot application via Spring Data JPA and Hibernate.

## Concepts Covered
- Relational database design (`PRIMARY KEY`, `AUTO_INCREMENT`, `UNIQUE`, `CHECK` constraints)
- Object-Relational Mapping (ORM) with JPA `@Entity`, `@Table`, `@Id`, `@GeneratedValue`, `@Column`
- `JpaRepository<Student, Long>` built-in CRUD operations (`save`, `findAll`, `findById`, `deleteById`)
- Custom derived query methods (`existsByEmail`, `findByDepartment`, `findByStudentNameContainingIgnoreCase`, `findByMarksGreaterThan`)
- Hibernate `ddl-auto=update` for local dev vs Flyway/Liquibase migrations for production

## Prerequisites
- MySQL Server 8/9 and MySQL Workbench installed
- Day 01 backend setup (`Day-01-Spring-REST/src/backend/student-management`)

## Technologies Used
- MySQL 8/9 (`studentdb`)
- Spring Data JPA & Hibernate 6
- MySQL Connector/J

## Folder Structure
```text
Day-02-Spring-Data-JPA/
├── src/
│   └── database/
│       ├── studentdb.sql
│       └── sample-data.sql
├── screenshots/
└── README.md
```
*(Canonical JPA Entity, Repository, and `application.properties` live in `../Day-01-Spring-REST/src/backend/student-management/` with zero duplicate copies.)*

## Implementation Explanation
`studentdb.sql` creates the `studentdb` database and `students` table with `student_id` as the auto-increment primary key, `email` as a unique column, and a check constraint ensuring `marks` stays between `0` and `100`. `sample-data.sql` seeds 15 student records and provides SQL queries for retrieving, filtering, updating, and deleting rows.

## Important Code Explanation
```sql
CREATE TABLE IF NOT EXISTS students (
    student_id   BIGINT       NOT NULL AUTO_INCREMENT,
    student_name VARCHAR(100) NOT NULL,
    department   VARCHAR(50)  NOT NULL,
    email        VARCHAR(150) NOT NULL,
    marks        INT          NOT NULL,
    PRIMARY KEY (student_id),
    UNIQUE KEY uk_students_email (email),
    CONSTRAINT chk_students_marks CHECK (marks >= 0 AND marks <= 100)
);
```
- `PRIMARY KEY (student_id)`: Uniquely identifies every row; mapped to `@Id` and `GenerationType.IDENTITY` in `Student.java`.
- `UNIQUE KEY uk_students_email (email)`: Guarantees no two students can register with the same email.

## Execution Steps
1. Open **MySQL Workbench**.
2. Execute `Day-02-Spring-Data-JPA/src/database/studentdb.sql`.
3. Execute `Day-02-Spring-Data-JPA/src/database/sample-data.sql`.
4. Start the backend in `Day-01-Spring-REST/src/backend/student-management`.

## Expected Output
- `studentdb.students` table exists with 15+ student records.
- Hibernate logs SQL statements in the Spring Boot console (`spring.jpa.show-sql=true`).

## Screenshots
*(No screenshots captured yet for Day 02. Capture the following manually into `Day-02-Spring-Data-JPA/screenshots/` and add them here:)*
- `01-jpa-entity.png` — `Student.java` entity code
- `02-repository-interface.png` — `StudentRepository.java` code
- `03-database-configuration.png` — `application.properties` and `.env.example`
- `04-hibernate-sql-output.png` — Hibernate SQL logs in terminal
- `05-postman-response.png` — Postman response after DB save
- `06-mysql-table-output.png` — `SELECT * FROM students;` output in MySQL Workbench

## What I Learned
- How JPA maps Java objects directly to MySQL tables without writing boilerplate JDBC code.
- How Spring Data JPA parses method names like `findByStudentNameContainingIgnoreCase` into SQL queries automatically.

## GitHub Submission Details
- **Repository:** `https://github.com/ShaikMohammedSameer3903/wtn_fullstack-practice_klu`
- **Branch:** `main`
- **Suggested Commit:** `Day 02: Complete Spring Data JPA practical with screenshots`
