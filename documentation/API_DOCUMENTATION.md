API Documentation
=================

Base URL: `http://localhost:8082` (Students endpoints: `http://localhost:8082/api/students`)
Swagger UI: `http://localhost:8082/swagger-ui/index.html`

Authentication (JWT Bearer)
---------------------------

Public routes (no token needed): `POST /api/auth/login`, `/swagger-ui/**`, `/swagger-ui.html`, `/v3/api-docs/**`

Protected routes (JWT required): All `/api/students/**` endpoints require the header:

```http
Authorization: Bearer <token>
```

Calling `/api/students/**` without a valid token returns `401 Unauthorized`:

```json
{
  "timestamp": "2026-12-21T10:00:00",
  "status": 401,
  "error": "Unauthorized",
  "message": "Authentication required. Please provide a valid Bearer token."
}
```

Admin Login - `POST /api/auth/login`

Checks the username and password configured in `Day-01-Spring-REST/.env` (`ADMIN_USERNAME`, `ADMIN_PASSWORD`, `ADMIN_ROLE`) and returns a signed JWT (`JWT_SECRET`, `JWT_EXPIRATION_MS`).

Status codes: `200 OK`, `400 Bad Request`, `401 Unauthorized`

Request body:

```json
{
  "username": "admin",
  "password": "YOUR_ADMIN_PASSWORD"
}
```

Response body (`200 OK`):

```json
{
  "username": "admin",
  "role": "ADMIN",
  "token": "eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJhZG1pbiIsInJvbGUiOiJBRE1JTiJ9.<signature>"
}
```

Response body (`401 Unauthorized`):

```json
{
  "message": "Invalid username or password"
}
```

Student Endpoints
-----------------

Every `/api/students/**` request must include `Authorization: Bearer <token>`.

1. Register Student - `POST /api/students`

Status codes: `201 Created`, `400 Bad Request`, `401 Unauthorized`, `409 Conflict`

Request body:

```json
{
  "studentName": "Aarav Sharma",
  "department": "CSE",
  "email": "aarav.sharma@wipro.edu",
  "marks": 92
}
```

2. Get All Students - `GET /api/students?page=0&size=10&sortBy=studentId&sortDir=asc`

Status codes: `200 OK`, `400 Bad Request` (if `page < 0` or `size < 1`), `401 Unauthorized`

3. Get Student Statistics - `GET /api/students/stats`

Returns total students, overall average marks, and counts per department across the whole `students` table.

Status codes: `200 OK`, `401 Unauthorized`

Response body (`200 OK`):

```json
{
  "totalStudents": 15,
  "averageMarks": 86.2,
  "departmentCounts": {
    "CSE": 5,
    "ECE": 2,
    "IT": 3,
    "MECH": 2,
    "EEE": 2,
    "CIVIL": 1
  }
}
```

4. Get Student by ID - `GET /api/students/{id}`

Status codes: `200 OK`, `400 Bad Request` (non-numeric ID), `401 Unauthorized`, `404 Not Found`

5. Update Student - `PUT /api/students/{id}`

Status codes: `200 OK`, `400 Bad Request`, `401 Unauthorized`, `404 Not Found`, `409 Conflict`

6. Delete Student - `DELETE /api/students/{id}`

Status codes: `204 No Content`, `401 Unauthorized`, `404 Not Found`

7. Search by Name - `GET /api/students/search?name=Aarav`

Status codes: `200 OK`, `400 Bad Request`, `401 Unauthorized`

8. Filter by Department - `GET /api/students/department/CSE`

Status codes: `200 OK`, `401 Unauthorized`

9. Marks Greater Than - `GET /api/students/marks-greater-than?marks=80`

Status codes: `200 OK`, `400 Bad Request`, `401 Unauthorized`
