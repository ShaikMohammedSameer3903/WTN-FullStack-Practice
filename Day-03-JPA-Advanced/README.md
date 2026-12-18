# Day 03 — Spring Data JPA Advanced Operations

## Objective
Implement pagination, sorting, DTO mapping, and derived query filters in the Service and Repository layers.

## Files in `src/` (Synced with `backend/student-management`)
- `service/StudentService.java` — Uses `PageRequest.of(page, size, sort)` and `Sort` for pagination/sorting, duplicate email validation, and filter orchestration
- `repository/StudentRepository.java` — Derived query methods (`findByDepartment`, `findByStudentNameContainingIgnoreCase`, `findByMarksGreaterThan`)
- `dto/StudentRequest.java` & `dto/StudentResponse.java` — Input/output DTOs
- `mapper/StudentMapper.java` — Converts between `Student` entity and DTOs
