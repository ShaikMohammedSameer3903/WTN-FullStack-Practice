import { Component } from '@angular/core';
import { StudentComponent } from './components/student/student.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [StudentComponent],
  template: `
    <main class="container">
      <header class="page-header">
        <span class="tag">Day 26 - Angular Data Binding</span>
        <h1>Student Profile &amp; Data Binding Lab</h1>
      </header>
      <app-student />
    </main>
  `,
  styles: [
    `
      .page-header {
        margin-bottom: 1.5rem;
      }
      .tag {
        display: inline-block;
        background: #dbeafe;
        color: #1e40af;
        font-size: 0.78rem;
        font-weight: 600;
        padding: 0.2rem 0.6rem;
        border-radius: 999px;
      }
      h1 {
        margin: 0.4rem 0 0;
        font-size: 1.6rem;
      }
    `
  ]
})
export class AppComponent {}
