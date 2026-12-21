Day 02 - Spring Data JPA and MySQL
====================================

Goal
----

Set up the `studentdb` MySQL database, load sample student rows, and connect the Spring Boot app to MySQL using Spring Data JPA and Hibernate.

Topics Practiced
----------------

- SQL constraints (`PRIMARY KEY`, `AUTO_INCREMENT`, `UNIQUE`, `CHECK`)
- JPA mapping annotations (`@Entity`, `@Table`, `@Id`, `@GeneratedValue`, `@Column`)
- `JpaRepository<Student, Long>` built-in CRUD methods
- Derived query methods (`existsByEmail`, `findByDepartment`, `findByStudentNameContainingIgnoreCase`, `findByMarksGreaterThan`)
- Using `ddl-auto=update` in local dev vs migration tools like Flyway or Liquibase in production

What You Need
-------------

- MySQL Server 8 or 9 and MySQL Workbench
- Backend project in `Day-01-Spring-REST/`

Tech Stack
----------

- MySQL 8/9 (`studentdb`)
- Spring Data JPA and Hibernate 6
- MySQL Connector/J

Folder Layout
-------------

```text
Day-02-Spring-Data-JPA/
├── src/
│   ├── studentdb.sql
│   ├── sample-data.sql
│   └── practice-queries.sql
├── screenshots/
└── README.md
```

The Java entity, repository, and `application.properties` live in `Day-01-Spring-REST/` so there are no duplicate files.

How It Works
------------

`studentdb.sql` creates the `studentdb` database and the `students` table. `student_id` is the auto-increment primary key, `email` has a unique key, and a check constraint limits `marks` to `0..100`. `sample-data.sql` inserts 15 sample student records and includes sample `SELECT` queries. `practice-queries.sql` has standalone `UPDATE` and `DELETE` queries for manual SQL practice.

Code Snippet
------------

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

- `PRIMARY KEY (student_id)` maps to `@Id` with `GenerationType.IDENTITY` in `Student.java`.
- `UNIQUE KEY uk_students_email (email)` prevents duplicate email addresses at the database level too.

How to Run
----------

1. Open MySQL Workbench.
2. Run `Day-02-Spring-Data-JPA/src/studentdb.sql`.
3. Run `Day-02-Spring-Data-JPA/src/sample-data.sql`.
4. Start the backend from `Day-01-Spring-REST/`.

Expected Output
---------------

- `studentdb.students` has 15 sample rows ready to query.
- When Spring Boot runs, Hibernate prints formatted SQL queries in the console because `spring.jpa.show-sql=true`.

Screenshots
-----------

Save screenshots manually in `Day-02-Spring-Data-JPA/screenshots/`:
- `01-jpa-entity.png` (`Student.java`)
- `02-repository-interface.png` (`StudentRepository.java`)
- `03-database-configuration.png` (`application.properties` and `.env.example`)
- `04-hibernate-sql-output.png` (Hibernate SQL logs in terminal)
- `05-postman-response.png` (Postman response after saving a student)
- `06-mysql-table-output.png` (`SELECT * FROM students;` in MySQL Workbench)

Notes From Today
----------------

- JPA saves us from writing repetitive JDBC connection and `ResultSet` boilerplate.
- Derived method names like `findByStudentNameContainingIgnoreCase` let Spring generate the SQL query automatically.
