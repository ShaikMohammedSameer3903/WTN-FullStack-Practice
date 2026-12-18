# Source Reference — Day 05: Spring Testing & Mocking

To keep a single canonical backend without duplicate Java code, all test files for Day 05 live inside [`Day-01-Spring-REST/src/backend/student-management/`](../../Day-01-Spring-REST/src/backend/student-management/):

- `src/test/java/com/wipro/studentmanagement/service/StudentServiceTest.java` (7 JUnit 5 + Mockito unit tests)
- `src/test/java/com/wipro/studentmanagement/controller/StudentControllerTest.java` (5 `@WebMvcTest` + `MockMvc` slice tests)
