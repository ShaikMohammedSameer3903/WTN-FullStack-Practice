import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { StudentApiService } from '../../services/student-api.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [FormsModule, RouterLink],
  template: `
    <section class="card home-card">
      <h2>Spring Boot REST API Integration &amp; Routing</h2>
      <p>
        Navigate across <code>/home</code>, <code>/students</code>, <code>/students/:id</code>, and
        <code>/add-student</code> using Angular Router and <code>HttpClient</code>.
      </p>

      <div class="quick-links">
        <a routerLink="/students" class="btn primary">Browse Students</a>
        <a routerLink="/add-student" class="btn outline">Register New Student</a>
      </div>
    </section>

    <section class="card auth-card">
      <h3>Backend JWT Login (http://localhost:8082/api/auth/login)</h3>
      <p class="hint">
        Day-01 Spring Boot API requires a Bearer token. Sign in below to store the token for <code>authInterceptor</code>.
      </p>

      <form (ngSubmit)="signIn()" class="login-grid">
        <input type="text" name="username" [(ngModel)]="username" placeholder="Username (e.g. admin)" required />
        <input type="password" name="password" [(ngModel)]="password" placeholder="Password" required />
        <button type="submit" class="btn primary" [disabled]="isLoggingIn">
          {{ isLoggingIn ? 'Signing in...' : 'Sign In' }}
        </button>
        @if (studentApi.hasToken()) {
          <button type="button" class="btn outline" (click)="signOut()">Clear Token</button>
        }
      </form>

      @if (authStatus) {
        <p class="status success">{{ authStatus }}</p>
      }
      @if (authError) {
        <p class="status error">{{ authError }}</p>
      }
    </section>
  `,
  styles: [
    `
      .home-card { margin-bottom: 1.25rem; }
      .quick-links { display: flex; gap: 0.75rem; margin-top: 1rem; }
      .btn {
        display: inline-block;
        padding: 0.5rem 0.95rem;
        border-radius: 6px;
        text-decoration: none;
        font-weight: 600;
        border: 1px solid #cbd5e1;
        cursor: pointer;
      }
      .btn.primary { background: #2563eb; border-color: #2563eb; color: #ffffff; }
      .btn.outline { background: #ffffff; color: #1e293b; }
      .hint { color: #475569; font-size: 0.9rem; }
      .login-grid { display: flex; flex-wrap: wrap; gap: 0.6rem; margin-top: 0.75rem; }
      .login-grid input {
        padding: 0.5rem 0.7rem;
        border: 1px solid #cbd5e1;
        border-radius: 6px;
      }
      .status { margin-top: 0.75rem; padding: 0.55rem 0.75rem; border-radius: 6px; font-size: 0.88rem; }
      .status.success { background: #dcfce7; color: #166534; }
      .status.error { background: #fee2e2; color: #991b1b; }
    `
  ]
})
export class HomeComponent {
  username = 'admin';
  password = '';
  isLoggingIn = false;
  authStatus = '';
  authError = '';

  constructor(public studentApi: StudentApiService) {}

  signIn(): void {
    this.isLoggingIn = true;
    this.authStatus = '';
    this.authError = '';

    this.studentApi
      .login(this.username, this.password)
      .pipe(finalize(() => (this.isLoggingIn = false)))
      .subscribe({
        next: (res) => {
          this.authStatus = `Authenticated as ${res.username} (${res.role}). JWT token stored.`;
        },
        error: (err: Error) => {
          this.authError = err.message;
        }
      });
  }

  signOut(): void {
    this.studentApi.logout();
    this.authStatus = 'JWT token cleared from localStorage.';
  }
}
