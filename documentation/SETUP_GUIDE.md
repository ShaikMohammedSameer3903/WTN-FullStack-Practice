Windows Setup and Execution Guide
=================================

1. Check Prerequisites
----------------------

```powershell
java -version
node -v
npm -v
git --version
```

2. Create the MySQL Database
----------------------------

Open MySQL Workbench, connect to your local MySQL server, and run:
1. `Day-02-Spring-Data-JPA/src/studentdb.sql`
2. `Day-02-Spring-Data-JPA/src/sample-data.sql`

3. Run the Spring Boot Backend (Port 8082)
------------------------------------------

Copy `.env.example` to `.env` inside `Day-01-Spring-REST/` and set `DB_PASSWORD`, `ADMIN_PASSWORD`, and `JWT_SECRET`, or pass them as environment variables:

```powershell
cd Day-01-Spring-REST
.\mvnw.cmd spring-boot:run
```

4. Run the React Frontend (Port 5173)
-------------------------------------

Copy `.env.example` to `.env` inside `Day-15-React-Components/`, then run:

```powershell
cd Day-15-React-Components
npm install
npm run dev
```

Open `http://localhost:5173/login` in your browser.

Common Errors and Fixes
-----------------------

- Port 8082 already in use: run `netstat -ano | findstr :8082` and then `taskkill /PID <pid> /F`.
- MySQL access denied: check `DB_USERNAME` and `DB_PASSWORD` in `Day-01-Spring-REST/.env`.
- Unknown database `studentdb`: run `Day-02-Spring-Data-JPA/src/studentdb.sql` in MySQL Workbench.
- Missing `ADMIN_PASSWORD` or `JWT_SECRET` on startup: make sure `Day-01-Spring-REST/.env` exists and defines both values.
- CORS error in browser: check `CORS_ALLOWED_ORIGINS` in `Day-01-Spring-REST/.env` includes `http://localhost:5173`.
- React cannot reach backend: confirm Spring Boot is running on `8082` and check `VITE_API_BASE_URL` and `VITE_AUTH_API_URL` in `Day-15-React-Components/.env`.
