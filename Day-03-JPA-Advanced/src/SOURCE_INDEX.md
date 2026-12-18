# Source Reference — Day 03: Spring Data JPA Advanced Operations

To keep a single canonical backend without duplicate Java code, all source files for Day 03 live inside [`Day-01-Spring-REST/src/backend/student-management/`](../../Day-01-Spring-REST/src/backend/student-management/):

- `src/main/java/com/wipro/studentmanagement/service/StudentService.java` (pagination with `PageRequest`, sorting with `Sort`, business logic)
- `src/main/java/com/wipro/studentmanagement/repository/StudentRepository.java` (derived queries: `findByDepartment`, `findByStudentNameContainingIgnoreCase`, `findByMarksGreaterThan`)
- `src/main/java/com/wipro/studentmanagement/dto/StudentRequest.java`
- `src/main/java/com/wipro/studentmanagement/dto/StudentResponse.java`
- `src/main/java/com/wipro/studentmanagement/mapper/StudentMapper.java`
