import { Component } from '@angular/core';
import { StudentDirectoryComponent } from './components/student-directory/student-directory.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [StudentDirectoryComponent],
  template: `
    <main class="container">
      <header class="hero">
        <span class="badge">Day 27 - Directives, Control Flow &amp; Built-in Pipes</span>
        <h1>Student Directory &amp; Pipe Showcase</h1>
      </header>
      <app-student-directory />
    </main>
  `,
  styles: [
    `
      .hero { margin-bottom: 1.5rem; }
      .badge {
        display: inline-block;
        background: #ede9fe;
        color: #5b21b6;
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
