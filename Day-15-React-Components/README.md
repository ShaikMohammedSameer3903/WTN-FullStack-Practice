Day 15 - React Components, Hooks, Router and Backend Integration
================================================================

Goal
----

Build the React + Vite frontend for the Student Management System. It includes an animated login page (GSAP + HTML5 Canvas), `.env` configuration, protected routes, dashboard stats, search, department and marks filtering, and full CRUD calls to the Spring Boot backend on port 8082.

Topics Practiced
----------------

- Functional components, JSX, props, and composition (`Header`, `Sidebar`, `StudentCard`, `StudentTable`, `StudentForm`, `SearchBar`)
- React Hooks (`useState`, `useEffect`, `useRef`, `useCallback`, and custom hook `useStudents`)
- Routing and auth guard (`react-router-dom`, `AuthContext`, `ProtectedRoute`)
- Axios interceptors for attaching `Authorization: Bearer <token>` and handling `401` logout
- GSAP entrance timeline and interactive canvas mask (`Login.jsx`, `LogCanvas.jsx`, `Cursor.jsx`)

What You Need
-------------

- Node.js and npm installed
- Spring Boot backend running on `http://localhost:8082`

Tech Stack
----------

- React 18.3.1 and React Router DOM 7.18.8
- Vite 6.0.0
- Axios 1.7.9
- GSAP 3.15.1
- CSS Modules and CSS custom properties (`tokens.css`, `global.css`)

Folder Layout
-------------

```text
Day-15-React-Components/
├── .env.example
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   ├── config/env.js
│   ├── context/AuthContext.jsx
│   ├── hooks/useStudents.js
│   ├── lib/loadImages.js
│   ├── services/studentService.js
│   ├── styles/
│   │   ├── global.css
│   │   └── tokens.css
│   ├── components/
│   └── pages/
├── screenshots/
└── README.md
```

How It Works
------------

`config/env.js` reads branding text, API URLs (`8082`), department options, and marks bounds from `.env`. `Login.jsx` renders the hero with `LogCanvas.jsx` and sends credentials to `POST /api/auth/login` through `AuthContext`. The returned JWT session is saved in `localStorage`.

`studentService.js` attaches `Authorization: Bearer <token>` to every `/api/students` request using an Axios request interceptor, and clears the session and redirects to `/login` if a `401` comes back. `Dashboard.jsx`, `Students.jsx`, `AddStudent.jsx`, and `EditStudent.jsx` use `studentService.js` and `useStudents.js` to load stats and manage student records.

Code Snippet
------------

```javascript
export const createStudent = async (studentData) => {
  const response = await api.post('', studentData);
  return response.data;
};
```

`api` is an Axios instance whose `baseURL` comes from `appConfig.apiBaseUrl` (`http://localhost:8082/api/students`).

How to Run
----------

Copy `.env.example` to `.env` inside `Day-15-React-Components/`, then install packages and start the dev server:

```powershell
cd Day-15-React-Components
npm install
npm run dev
```

To verify the production bundle:

```powershell
npm run build
```

Open `http://localhost:5173/login` and sign in using the `ADMIN_USERNAME` and `ADMIN_PASSWORD` set in `Day-01-Spring-REST/.env`.

Expected Output
---------------

- The animated Login Hero loads at `http://localhost:5173/login`.
- After signing in, the Dashboard shows live totals, average marks, and department counts from `/api/students/stats`, and the Students page supports search, filtering, add, edit, and delete.

Screenshots
-----------

Save screenshots manually in `Day-15-React-Components/screenshots/`:
- `01-react-project-structure.png` (`Day-15-React-Components` folder tree)
- `02-login-hero-animation.png` (`http://localhost:5173/login` after GSAP reveal and canvas effect)
- `03-dashboard-output.png` (Dashboard `/` after login)
- `04-students-directory.png` (Students table with search and department filter `/students`)
- `05-add-student-form.png` (Add Student form and validation `/add`)

Notes From Today
----------------

- Putting API calls and loading/error state inside `useStudents` keeps page components clean.
- Wrapping GSAP animations in `gsap.context()` and calling `revert()` on cleanup avoids duplicate animations under React `StrictMode`.
