# Day 05 — Spring Testing & Mocking (JUnit 5, Mockito & MockMvc)

## Objective
Unit test `StudentService` in isolation with Mockito and slice-test `StudentController` HTTP endpoints with `MockMvc`.

## Files in `src/` (Synced with `backend/student-management`)
- `test/java/com/wipro/studentmanagement/service/StudentServiceTest.java` — 7 unit tests using `@Mock`, `@InjectMocks`, `when().thenReturn()`, and `verify()`
- `test/java/com/wipro/studentmanagement/controller/StudentControllerTest.java` — 5 `@WebMvcTest` controller tests using `MockMvc` and `@MockitoBean`

## Run Tests
```powershell
cd ..\backend\student-management
.\mvnw.cmd test -o
```
Expected result: **12 tests run, 0 failures, 0 errors**.
