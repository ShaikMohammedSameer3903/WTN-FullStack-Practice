# Day 02 — Spring Data JPA & MySQL Connectivity

## Objective
Connect Spring Boot to MySQL (`studentdb`) using Spring Data JPA, Hibernate, and `.env`-backed credentials.

## Files in `src/` (Synced with `backend/student-management`)
- `entity/Student.java` — `@Entity`, `@Table(name = "students")`, `@Id`, `@GeneratedValue(strategy = GenerationType.IDENTITY)`, `@Column`
- `repository/StudentRepository.java` — Extends `JpaRepository<Student, Long>` with `existsByEmail`, `findByDepartment`, `findByStudentNameContainingIgnoreCase`, and `findByMarksGreaterThan`
- `resources/application.properties` — Imports `.env` via `spring.config.import=optional:file:.env[.properties]`
- `resources/application-example.properties` — Safe template without real passwords

## SQL Scripts
See `..\database\studentdb.sql` and `..\database\sample-data.sql`.
