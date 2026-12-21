Day 03 - Spring Data JPA Advanced Operations
============================================

Goal
----

Add pagination, sorting, DTO mapping, and filtered queries (`department`, `name`, `marks` threshold) in the backend without duplicating files.

Topics Practiced
----------------

- Pagination (`Pageable`, `PageRequest.of(page, size, sort)`, `Page<StudentResponse>`)
- Dynamic sorting (`Sort.by(sortBy).ascending()` or `.descending()`)
- Derived JPA queries and aggregate queries (`findAverageMarks`, `countStudentsByDepartment`)
- Mapping entities to DTOs with `StudentMapper`

What You Need
-------------

- Day 01 and Day 02 set up with `studentdb` running

Tech Stack
----------

- Java 21
- Spring Data JPA (`Pageable`, `Page`, `Sort`)
- Spring Boot 3.4.3

Folder Layout
-------------

```text
Day-03-JPA-Advanced/
├── src/
│   └── SOURCE_INDEX.md
├── screenshots/
└── README.md
```

`SOURCE_INDEX.md` points directly to the backend files inside `Day-01-Spring-REST/`.

How It Works
------------

In `StudentService.java`, `getAllStudents(page, size, sortBy, sortDir)` checks that `page >= 0` and `size >= 1`, builds a `Sort` and `PageRequest`, fetches one page from `studentRepository.findAll(pageable)`, and maps each `Student` entity to `StudentResponse`. Separate methods handle name search, department filtering, marks filtering, and `/api/students/stats`.

Code Snippet
------------

```java
public Page<StudentResponse> getAllStudents(int page, int size, String sortBy, String sortDir) {
    if (page < 0 || size < 1) {
        throw new IllegalArgumentException("Page index must be >= 0 and page size must be >= 1.");
    }
    Sort sort = sortDir.equalsIgnoreCase("desc")
            ? Sort.by(sortBy).descending()
            : Sort.by(sortBy).ascending();
    Pageable pageable = PageRequest.of(page, size, sort);
    return studentRepository.findAll(pageable).map(studentMapper::toResponse);
}
```

`PageRequest.of(...)` turns into SQL `LIMIT` and `OFFSET` so we never load the whole table into memory at once.

How to Run
----------

```powershell
cd Day-01-Spring-REST
.\mvnw.cmd spring-boot:run
```

First get a JWT token from `POST http://localhost:8082/api/auth/login`, then call these endpoints with `Authorization: Bearer <token>`:
- `GET http://localhost:8082/api/students?page=0&size=5&sortBy=marks&sortDir=desc`
- `GET http://localhost:8082/api/students/department/CSE`
- `GET http://localhost:8082/api/students/search?name=Aarav`
- `GET http://localhost:8082/api/students/marks-greater-than?marks=85`
- `GET http://localhost:8082/api/students/stats`

Expected Output
---------------

- Paginated JSON with `content`, `totalElements`, `totalPages`, `size`, and `number`.
- Filtered lists matching the requested department, name text, or marks threshold.

Screenshots
-----------

Save screenshots manually in `Day-03-JPA-Advanced/screenshots/`:
- `01-pagination-sorting-code.png` (`StudentService.java` pagination code)
- `02-pagination-postman-response.png` (Paginated `GET /api/students?page=0&size=5&sortBy=marks&sortDir=desc`)
- `03-department-filter-response.png` (`GET /api/students/department/CSE`)
- `04-marks-filter-response.png` (`GET /api/students/marks-greater-than?marks=85`)

Notes From Today
----------------

- `Pageable` keeps queries fast as the table grows.
- Keeping entity-to-DTO conversion in `StudentMapper` keeps the service methods short and readable.
