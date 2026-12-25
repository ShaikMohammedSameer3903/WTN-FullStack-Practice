import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TemplateStudentFormComponent } from './components/template-student-form/template-student-form.component';
import { ReactiveStudentFormComponent } from './components/reactive-student-form/reactive-student-form.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, TemplateStudentFormComponent, ReactiveStudentFormComponent],
  template: `
    <main class="container">
      <header class="page-header">
        <span class="badge">Day 32 - Angular Forms &amp; Validation</span>
        <h1>Student Registration: Template-Driven vs Reactive Forms</h1>
      </header>

      <section class="token-bar">
        <label for="jwtInput">Optional JWT Bearer Token (from Day-01 /api/auth/login):</label>
        <input
          id="jwtInput"
          type="text"
          [(ngModel)]="jwtToken"
          placeholder="Paste Bearer token for http://localhost:8082/api/students"
        />
      </section>

      <div class="forms-grid">
        <app-template-student-form [jwtToken]="jwtToken" />
        <app-reactive-student-form [jwtToken]="jwtToken" />
      </div>
    </main>
  `,
  styles: [
    `
      .page-header { margin-bottom: 1.25rem; }
      .badge {
        display: inline-block;
        background: #fce7f3;
        color: #9d174d;
        padding: 0.2rem 0.65rem;
        border-radius: 999px;
        font-size: 0.78rem;
        font-weight: 600;
      }
      h1 { margin: 0.4rem 0 0; }
      .token-bar {
        display: flex;
        flex-direction: column;
        gap: 0.35rem;
        background: #ffffff;
        border: 1px solid #e2e8f0;
        border-radius: 10px;
        padding: 1rem;
        margin-bottom: 1.25rem;
      }
      .token-bar label { font-size: 0.85rem; font-weight: 600; }
      .token-bar input { padding: 0.5rem 0.7rem; border: 1px solid #cbd5e1; border-radius: 6px; }
      .forms-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(340px, 1fr));
        gap: 1.5rem;
      }
    `
  ]
})
export class AppComponent {
  jwtToken = '';
}
