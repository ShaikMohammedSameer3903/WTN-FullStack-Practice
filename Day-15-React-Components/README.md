# Day 15 — React Components, Hooks, Router & Backend Integration

## Objective
Build the React + Vite frontend (`Student Management System`) with reusable components, custom hooks, `.env`-driven configuration, GSAP Login Hero, and full Axios integration with Spring Boot on port `8082`.

## Files in `src/` (Synced with `frontend/student-management-ui/src`)
- `config/env.js` — Reads all `VITE_*` variables from `.env`
- `context/AuthContext.jsx` & `components/ProtectedRoute.jsx` — Login session protection
- `services/studentService.js` — Axios REST client (`http://localhost:8082/api/students`)
- `hooks/useStudents.js` — Custom React hook (`useState`, `useEffect`, `useCallback`)
- `components/` — `Header`, `Sidebar`, `StudentCard`, `StudentTable`, `StudentForm` (`useRef`), `SearchBar`, `Loading`, `ErrorMessage`, `Nav`, `LogCanvas`, `Cursor`
- `pages/` — `Login` (GSAP + Canvas hero), `Dashboard`, `Students`, `AddStudent`, `EditStudent`

## Run Frontend
```powershell
cd ..\frontend\student-management-ui
npm install
npm run dev
```
Open `http://localhost:5173/login`.
