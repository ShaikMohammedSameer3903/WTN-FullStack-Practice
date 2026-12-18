# Database Design

- **Database**: `studentdb`
- **Table**: `students`

| Column | Type | Constraints | Purpose |
| :--- | :--- | :--- | :--- |
| `student_id` | `BIGINT` | `PRIMARY KEY AUTO_INCREMENT` | Unique identifier for each student |
| `student_name` | `VARCHAR(100)` | `NOT NULL` | Student's full name |
| `department` | `VARCHAR(50)` | `NOT NULL` | Academic department (e.g., CSE, ECE) |
| `email` | `VARCHAR(150)` | `NOT NULL, UNIQUE` | Unique email address |
| `marks` | `INT` | `NOT NULL, CHECK (0..100)` | Percentage/marks between 0 and 100 |

## Schema Management: `ddl-auto=update` vs Production
- **Local Development**: `spring.jpa.hibernate.ddl-auto=update` automatically creates/updates tables from `@Entity` classes.
- **Production**: Never use `update` in production because it cannot safely drop columns or handle complex data migrations. Use `spring.jpa.hibernate.ddl-auto=validate` paired with **Flyway** or **Liquibase** versioned SQL migrations.
