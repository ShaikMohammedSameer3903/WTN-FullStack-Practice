# Day 15 — React Components, Hooks, Router & Backend Integration

## Objective
Build the canonical **React + Vite** frontend for the Student Management System, featuring an animated Login Hero (GSAP + HTML5 Canvas), `.env`-driven configuration, protected routes, dashboard analytics, search, department & marks filtering, and full CRUD integration with Spring Boot (`http://localhost:8082`).

## Concepts Covered
- Functional React components, JSX, props, and composition (`Header`, `Sidebar`, `StudentCard`, `StudentTable`, `StudentForm`, `SearchBar`)
- React Hooks (`useState`, `useEffect`, `useRef`, `useCallback`, custom hook `useStudents`)
- Client-side routing & protected routes (`react-router-dom`, `AuthContext`, `ProtectedRoute`)
- HTTP integration with Axios (`studentService.js`) and Vite `.env` variables
- GSAP intro animations and interactive Canvas masking (`Login.jsx`, `LogCanvas.jsx`, `Cursor.jsx`)

## Prerequisites
- Node.js & npm installed
- Spring Boot backend running on `http://localhost:8082`

## Technologies Used
- React 18.3.1 & React Router 6.28
- Vite 6.4.6
- Axios 1.7.9
- GSAP 3.15
- CSS3 (CSS Modules + sky-glass theme tokens)

## Folder Structure
```text
Day-15-React-Components/
├── src/
│   └── frontend/
│       └── student-management-ui/
│           ├── .env.example
│           ├── index.html
│           ├── package.json
│           ├── vite.config.js
│           └── src/
│               ├── App.jsx
│               ├── main.jsx
│               ├── config/env.js
│               ├── context/AuthContext.jsx
│               ├── hooks/useStudents.js
│               ├── lib/loadImages.js
│               ├── services/studentService.js
│               ├── styles/
│               │   ├── global.css
│               │   └── tokens.css
│               ├── components/
│               └── pages/
├── screenshots/
└── README.md
```

## Implementation Explanation
- `config/env.js` loads all branding, API URLs (`8082`), departments, and marks limits from `.env`.
- `Login.jsx` renders an animated hero with `LogCanvas.jsx` (pixelated preloader + cursor-driven moss reveal) and a Sign In modal authenticating via `POST /api/auth/login`.
- `Dashboard.jsx`, `Students.jsx`, `AddStudent.jsx`, and `EditStudent.jsx` connect to `/api/students` through `studentService.js` and `useStudents.js`.

## Important Code Explanation
```javascript
export const createStudent = async (studentData) => {
  const response = await api.post('', studentData);
  return response.data;
};
```
- `api` is an Axios instance configured with `baseURL: appConfig.apiBaseUrl` (`http://localhost:8082/api/students`).

## Execution Steps
```powershell
cd Day-15-React-Components\src\frontend\student-management-ui
# Ensure .env exists (copy .env.example -> .env)
npm install
npm run dev
```
- Production build check: `npm run build` (`120 modules transformed`, `dist/` built cleanly).
- Open `http://localhost:5173/login` and sign in with `admin` / `shaik`.

## Expected Output
- Animated Login Hero loads at `http://localhost:5173/login`.
- After sign-in, Dashboard displays live MySQL counts, average marks, department pills, and full CRUD student management.

## Screenshots
*(Capture the live interactive pages manually while logged in at `http://localhost:5173` into `Day-15-React-Components/screenshots/`:)*
- `01-react-project-structure.png` — `Day-15-React-Components/src/frontend/student-management-ui` folder tree
- `02-login-hero-animation.png` — `http://localhost:5173/login` after GSAP reveal + moss cursor effect
- `03-dashboard-output.png` — Authenticated Dashboard (`/`)
- `04-students-directory.png` — Students table with search & department filter (`/students`)
- `05-add-student-form.png` — Add Student form & validation (`/add`)

## What I Learned
- How React custom hooks (`useStudents`) keep API state and loading/error logic cleanly separated from UI components.
- How `gsap.context().revert()` prevents duplicate animations under React `StrictMode`.

## GitHub Submission Details
- **Repository:** `https://github.com/ShaikMohammedSameer3903/wtn_fullstack-practice_klu`
- **Branch:** `main`
- **Suggested Commit:** `Day 15: Complete React Components practical with screenshots`
