Day 25 - Angular CLI, Components and Study Notes
==================================================

Goal
----

Learn how to create an Angular workspace with Angular CLI and connect components, data binding, services, routing, and forms.

Folder Layout
-------------

```text
Day-25-Angular-CLI/
├── src/
│   └── .gitkeep
├── screenshots/
│   └── .gitkeep
└── README.md
```

The `src/` and `screenshots/` folders are kept clean as placeholders until the Angular app is generated.

What You Need
-------------

- Node.js and npm installed
- Angular CLI (`npm install -g @angular/cli`)

How to Run Once App Is Created
------------------------------

Once an Angular project is created inside `Day-25-Angular-CLI/src/`:

```powershell
cd Day-25-Angular-CLI\src\student-angular-app
ng serve -o
```

The dev server opens at `http://localhost:4200`.

Useful Angular CLI Commands
---------------------------

```powershell
npm install -g @angular/cli
ng new student-angular-app
ng serve -o
ng generate component student-list
ng generate service services/student
ng build
ng test
```

Short forms: `ng g c student-list` for components and `ng g s services/student` for services.

Angular Workspace Files
-----------------------

- `angular.json`: CLI settings for build, serve, styles, and entry files.
- `package.json`: npm packages and scripts (`ng serve`, `ng build`).
- `tsconfig.json`: TypeScript compiler options.
- `src/main.ts`: Entry file that bootstraps the app.
- `src/app/`: Components, services, routes, and templates (`app.component.ts`, `app.component.html`, `app.routes.ts`).

Study Notes
-----------

What is Angular?

Angular is a TypeScript frontend framework from Google for building Single Page Applications (SPAs). Unlike React (which is a UI library), Angular comes with routing, forms, HTTP client, and dependency injection built in.

Components and the 4 types of data binding:

```typescript
// student-card.component.ts
import { Component } from '@angular/core';

@Component({
  selector: 'app-student-card',
  templateUrl: './student-card.component.html',
})
export class StudentCardComponent {
  studentName = 'Aarav Sharma';
  marks = 92;
  isDisabled = false;

  onPromote(): void {
    this.marks += 2;
  }
}
```

```html
<!-- 1. Interpolation {{ }} -->
<h3>{{ studentName }} - Marks: {{ marks }}</h3>

<!-- 2. Property binding [ ] and 3. Event binding ( ) -->
<button [disabled]="isDisabled" (click)="onPromote()">
  Add Bonus Marks
</button>

<!-- 4. Two-way binding [(ngModel)] (needs FormsModule) -->
<input [(ngModel)]="studentName" placeholder="Edit name" />
```

Control flow (`@if` and `@for` in Angular 17+):

```html
@if (students.length > 0) {
  <ul>
    @for (s of students; track s.studentId) {
      <li>{{ s.studentName }} ({{ s.department }})</li>
    }
  </ul>
} @else {
  <p>No students found.</p>
}
```

Services, Dependency Injection, and `HttpClient`:

```typescript
// student.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class StudentService {
  private apiUrl = 'http://localhost:8082/api/students';

  constructor(private http: HttpClient) {}

  getStudents(): Observable<any> {
    return this.http.get(this.apiUrl);
  }
}
```

Components receive `StudentService` in their `constructor(private studentService: StudentService)` and subscribe inside `ngOnInit()`.

Routing (`RouterOutlet` and `routerLink`):

```typescript
// app.routes.ts
import { Routes } from '@angular/router';
import { StudentListComponent } from './student-list/student-list.component';

export const routes: Routes = [
  { path: 'students', component: StudentListComponent },
  { path: '', redirectTo: 'students', pathMatch: 'full' },
];
```

```html
<nav>
  <a routerLink="/students">Students</a>
</nav>
<router-outlet></router-outlet>
```

Forms:
- Template-driven forms (`FormsModule`) configure simple fields in HTML with `[(ngModel)]` and `required`.
- Reactive forms (`ReactiveFormsModule`) build and validate forms in TypeScript using `FormGroup`, `FormControl`, and `Validators`.

Viva and Interview Q&A
----------------------

1. Difference between Angular and React?
React focuses on the UI layer and lets you pick separate libraries for routing and HTTP. Angular is a complete TypeScript framework with built-in routing, forms, dependency injection, and `HttpClient`.

2. What is an Angular component?
A TypeScript class with `@Component` that connects class logic (`.ts`) with an HTML template (`.html`) and CSS file.

3. What are the 4 types of data binding?
Interpolation (`{{ value }}`), property binding (`[prop]="value"`), event binding (`(event)="fn()"`), and two-way binding (`[(ngModel)]="value"`).

4. What is Dependency Injection and `@Injectable({ providedIn: 'root' })`?
DI means Angular creates service instances and passes them into component constructors rather than components calling `new`. `providedIn: 'root'` shares one singleton instance across the app.

5. What is `ngOnInit()`?
A lifecycle hook that runs once after the component is created and its inputs are ready, usually used to fetch initial API data.

6. How is `HttpClient` different from `fetch()` or Axios?
`HttpClient` returns RxJS Observables (supporting `map`, `catchError`, and cancellation), while `fetch()` and Axios return Promises.

7. What is `<router-outlet>`?
The template placeholder where Angular renders the component for the active route.

8. When do you use Reactive Forms instead of Template-Driven Forms?
Use Reactive Forms for larger forms with dynamic fields, custom validation, and unit tests, because the form logic stays in TypeScript.

Screenshots
-----------

Pending implementation. Save screenshots inside `Day-25-Angular-CLI/screenshots/` once the app is created.
