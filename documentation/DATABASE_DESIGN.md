Database Design
===============

Database: `studentdb`
Table: `students`
SQL scripts: `Day-02-Spring-Data-JPA/src/studentdb.sql`, `sample-data.sql`, `practice-queries.sql`

| Column | Type | Constraints | Purpose |
| :--- | :--- | :--- | :--- |
| `student_id` | `BIGINT` | `PRIMARY KEY AUTO_INCREMENT` | Unique ID for each student |
| `student_name` | `VARCHAR(100)` | `NOT NULL` | Student full name |
| `department` | `VARCHAR(50)` | `NOT NULL` | Department code (e.g., CSE, ECE) |
| `email` | `VARCHAR(150)` | `NOT NULL, UNIQUE` | Unique email address |
| `marks` | `INT` | `NOT NULL, CHECK (0..100)` | Marks between 0 and 100 |

Schema Management (`ddl-auto=update` vs Production)
--------------------------------------------------

- Local development: `spring.jpa.hibernate.ddl-auto=update` creates or updates columns from `@Entity` classes automatically.
- Production: Avoid `update` because it cannot safely drop columns or run complex data migrations. Use `spring.jpa.hibernate.ddl-auto=validate` along with Flyway or Liquibase migration scripts.
