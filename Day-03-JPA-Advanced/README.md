# Day 03 — Spring Data JPA Advanced Operations

## Objective
Implement pagination, sorting, DTO mapping, and filtered querying (`department`, `name`, `marks > threshold`) in the Service and Repository layers without duplicating canonical backend code.

## Concepts Covered
- Pagination (`Pageable`, `PageRequest.of(page, size, sort)`, `Page<StudentResponse>`)
- Dynamic sorting (`Sort.by(sortBy).ascending()` / `.descending()`)
- Derived JPA queries (`findByDepartment`, `findByStudentNameContainingIgnoreCase`, `findByMarksGreaterThan`)
- DTO conversion via `StudentMapper`

## Prerequisites
- Day 01 & Day 02 completed (`studentdb` running with sample data)

## Technologies Used
- Java 21
- Spring Data JPA (`Pageable`, `Page`, `Sort`)
- Spring Boot 3.4.3

## Folder Structure
```text
Day-03-JPA-Advanced/
├── src/
│   └── SOURCE_INDEX.md   # Points to canonical files in Day-01-Spring-REST/src/backend/student-management
├── screenshots/
└── README.md
```

## Implementation Explanation
In `StudentService.java`, `getAllStudents(int page, int size, String sortBy, String sortDir)` builds a `Sort` and `PageRequest`, queries `studentRepository.findAll(pageable)`, and maps each `Student` entity into a `StudentResponse` DTO via `.map(studentMapper::toResponse)`. Dedicated endpoints also support case-insensitive name search, department filtering, and marks threshold queries.

## Important Code Explanation
```java
public Page<StudentResponse> getAllStudents(int page, int size, String sortBy, String sortDir) {
    Sort sort = sortDir.equalsIgnoreCase("desc")
            ? Sort.by(sortBy).descending()
            : Sort.by(sortBy).ascending();
    Pageable pageable = PageRequest.of(page, size, sort);
    return studentRepository.findAll(pageable).map(studentMapper::toResponse);
}
```
- `PageRequest.of(...)`: Generates efficient SQL `LIMIT` and `OFFSET` queries so large tables do not overload memory.

## Execution Steps
```powershell
cd Day-01-Spring-REST\src\backend\student-management
.\mvnw.cmd spring-boot:run
```
Test in Postman or browser:
- `GET http://localhost:8082/api/students?page=0&size=5&sortBy=marks&sortDir=desc`
- `GET http://localhost:8082/api/students/department/CSE`
- `GET http://localhost:8082/api/students/search?name=Sameer`
- `GET http://localhost:8082/api/students/marks-greater-than?marks=85`

## Expected Output
- Paginated JSON containing `content`, `totalElements`, `totalPages`, `size`, and `number`.
- Filtered lists matching the requested department, name substring, or marks threshold.

## Screenshots
*(No screenshots captured yet for Day 03. Capture the following manually into `Day-03-JPA-Advanced/screenshots/`:)*
- `01-pagination-sorting-code.png` — `StudentService.java` pagination logic
- `02-pagination-postman-response.png` — Paginated `GET /api/students?page=0&size=5&sortBy=marks&sortDir=desc`
- `03-department-filter-response.png` — `GET /api/students/department/CSE`
- `04-marks-filter-response.png` — `GET /api/students/marks-greater-than?marks=85`

## What I Learned
- How `Pageable` and `Page<T>` prevent memory spikes by fetching data page by page.
- How separating `StudentMapper` keeps entity-to-DTO conversion clean and reusable.

## GitHub Submission Details
- **Repository:** `https://github.com/ShaikMohammedSameer3903/wtn_fullstack-practice_klu`
- **Branch:** `main`
- **Suggested Commit:** `Day 03: Complete Advanced JPA practical with screenshots`
