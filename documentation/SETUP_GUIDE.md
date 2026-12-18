# Windows Setup & Execution Guide

## 1. Verify Prerequisites
```powershell
java -version
node -v
npm -v
git --version
```

## 2. Create MySQL Database
Open **MySQL Workbench**, connect to your local MySQL 8 instance, and execute:
1. `Day-02-Spring-Data-JPA/src/database/studentdb.sql`
2. `Day-02-Spring-Data-JPA/src/database/sample-data.sql`

## 3. Run Spring Boot Backend
```powershell
cd Day-01-Spring-REST\src\backend\student-management
$env:DB_USERNAME="root"
$env:DB_PASSWORD="YOUR_MYSQL_PASSWORD"
.\mvnw.cmd spring-boot:run
```

## 4. Run React Frontend
```powershell
cd Day-15-React-Components\src\frontend\student-management-ui
npm install
npm run dev
```
Open `http://localhost:5173` in your browser.

## Common Errors & Fixes
- **Port 8082 already in use**: Find and stop the process with `netstat -ano | findstr :8082` then `taskkill /PID <pid> /F`.
- **MySQL Access Denied**: Ensure `$env:DB_PASSWORD` matches your MySQL `root` password.
- **Unknown database 'studentdb'**: Run `Day-02-Spring-Data-JPA/src/database/studentdb.sql` in MySQL Workbench.
- **CORS Error**: Ensure `CorsConfig.java` allows `http://localhost:5173` and backend is running on port `8082`.
- **React unable to connect**: Verify Spring Boot is running and check `VITE_API_BASE_URL` in `.env`.
