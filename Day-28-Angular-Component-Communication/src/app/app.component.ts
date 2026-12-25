import { Component } from '@angular/core';
import { ParentComponent } from './components/parent/parent.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ParentComponent],
  template: `
    <main class="container">
      <header class="page-header">
        <span class="badge">Day 28 - Component Communication</span>
        <h1>&#64;Input, &#64;Output &amp; Reusable StudentCard</h1>
      </header>
      <app-parent />
    </main>
  `,
  styles: [
    `
      .page-header { margin-bottom: 1.5rem; }
      .badge {
        display: inline-block;
        background: #dcfce7;
        color: #166534;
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
