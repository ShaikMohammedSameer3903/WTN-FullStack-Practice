import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <header class="topbar">
      <div class="container nav-wrap">
        <div class="brand">Day 31 &bull; Angular Routing &amp; HttpClient</div>
        <nav class="nav-links" aria-label="Primary Navigation">
          <a routerLink="/home" routerLinkActive="active">Home</a>
          <a routerLink="/students" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">Students</a>
          <a routerLink="/add-student" routerLinkActive="active">Add Student</a>
        </nav>
      </div>
    </header>
    <main class="container">
      <router-outlet />
    </main>
  `,
  styles: [
    `
      .topbar {
        background: #0f172a;
        color: #f8fafc;
        border-bottom: 3px solid #2563eb;
      }
      .nav-wrap {
        display: flex;
        justify-content: space-between;
        align-items: center;
        flex-wrap: wrap;
        gap: 0.75rem;
      }
      .brand {
        font-weight: 700;
        font-size: 1.05rem;
      }
      .nav-links {
        display: flex;
        gap: 0.6rem;
      }
      .nav-links a {
        color: #cbd5e1;
        text-decoration: none;
        padding: 0.4rem 0.8rem;
        border-radius: 6px;
        font-weight: 500;
      }
      .nav-links a.active,
      .nav-links a:hover {
        background: #1e293b;
        color: #ffffff;
      }
    `
  ]
})
export class AppComponent {}
