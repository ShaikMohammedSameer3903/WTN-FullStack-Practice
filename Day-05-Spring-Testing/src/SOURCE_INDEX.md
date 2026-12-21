Day 05 Source Files
===================

To avoid duplicate Java test files, the Day 05 tests live in [Day-01-Spring-REST](../../Day-01-Spring-REST/):

- `Day-01-Spring-REST/src/test/java/com/wipro/studentmanagement/service/StudentServiceTest.java` (12 JUnit 5 + Mockito unit tests)
- `Day-01-Spring-REST/src/test/java/com/wipro/studentmanagement/controller/StudentControllerTest.java` (16 `@WebMvcTest` + `MockMvc` slice tests)
- `Day-01-Spring-REST/src/test/java/com/wipro/studentmanagement/controller/AuthControllerTest.java` (3 login endpoint tests)
- `Day-01-Spring-REST/src/test/resources/application.properties` (test-only auth and JWT properties)
