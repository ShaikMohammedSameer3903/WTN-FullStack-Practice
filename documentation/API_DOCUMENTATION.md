# API Documentation

Base URL: `http://localhost:8082/api/students`
Interactive Swagger UI: `http://localhost:8082/swagger-ui/index.html`

## Endpoints

### 1. Register Student — `POST /api/students`
- **Status Codes**: `201 Created`, `400 Bad Request`, `409 Conflict`
- **Request Body**:
```json
{
  "studentName": "Aarav Sharma",
  "department": "CSE",
  "email": "aarav.sharma@wipro.edu",
  "marks": 92
}
```

### 2. Get All Students — `GET /api/students?page=0&size=10&sortBy=studentId&sortDir=asc`
- **Status Code**: `200 OK`

### 3. Get Student by ID — `GET /api/students/{id}`
- **Status Codes**: `200 OK`, `404 Not Found`

### 4. Update Student — `PUT /api/students/{id}`
- **Status Codes**: `200 OK`, `400 Bad Request`, `404 Not Found`, `409 Conflict`

### 5. Delete Student — `DELETE /api/students/{id}`
- **Status Codes**: `204 No Content`, `404 Not Found`

### 6. Search by Name — `GET /api/students/search?name=Aarav`
### 7. Filter by Department — `GET /api/students/department/CSE`
### 8. Marks Greater Than — `GET /api/students/marks-greater-than?marks=80`
