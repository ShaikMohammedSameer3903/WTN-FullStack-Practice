import { Component } from '@angular/core';
import { StudentComponent } from './components/student/student.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [StudentComponent],
  template: `
    <main class="container">
      <header class="page-header">
        <span class="badge">Day 30 - Services &amp; Dependency Injection</span>
        <h1>StudentService CRUD via Angular DI</h1>
      </header>
      <app-student />
    </main>
  `,
  styles: [
    `
      .page-header { margin-bottom: 1.5rem; }
      .badge {
        display: inline-block;
        background: #cffafe;
        color: #155e75;
        padding: 0.2rem 0.65rem;
        border-radius: 999px;
        font-size: 0.78rem;
        font-weight: 600;
      }
      h1 { margin: 0.4rem 0 0; }
    `
  ]
})
export class AppComponent {}
