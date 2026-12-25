import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { StudentPayload } from '../../models/student.model';
import { StudentApiService } from '../../services/student-api.service';

@Component({
  selector: 'app-add-student',
  standalone: true,
  imports: [FormsModule, RouterLink],
  template: `
    <section class="card form-card">
      <h2>Add Student (POST /api/students)</h2>
      <form (ngSubmit)="onSubmit()" class="form-stack">
        <label>
          <span>Student Name</span>
          <input type="text" name="studentName" [(ngModel)]="model.studentName" required />
        </label>
        <label>
          <span>Department</span>
          <select name="department" [(ngModel)]="model.department">
            @for (dept of departments; track dept) {
              <option [value]="dept">{{ dept }}</option>
            }
          </select>
        </label>
        <label>
          <span>Email</span>
          <input type="email" name="email" [(ngModel)]="model.email" required />
        </label>
        <label>
          <span>Marks (0 - 100)</span>
          <input type="number" name="marks" min="0" max="100" [(ngModel)]="model.marks" required />
        </label>

        @if (errorMessage) {
          <div class="error-box">{{ errorMessage }}</div>
        }

        <div class="actions">
          <button type="submit" class="btn primary" [disabled]="isSubmitting">
            {{ isSubmitting ? 'Saving...' : 'Create Student' }}
          </button>
          <a routerLink="/students" class="btn outline">Cancel</a>
        </div>
      </form>
    </section>
  `,
  styles: [
    `
      .form-card { max-width: 520px; }
      .form-stack { display: flex; flex-direction: column; gap: 0.85rem; }
      .form-stack label { display: flex; flex-direction: column; gap: 0.3rem; font-weight: 600; font-size: 0.88rem; }
      .form-stack input, .form-stack select { padding: 0.55rem 0.7rem; border: 1px solid #cbd5e1; border-radius: 6px; font: inherit; }
      .error-box { padding: 0.75rem; background: #fee2e2; color: #991b1b; border-radius: 6px; font-size: 0.88rem; }
      .actions { display: flex; gap: 0.6rem; }
      .btn {
        padding: 0.5rem 0.9rem;
        border-radius: 6px;
        text-decoration: none;
        font-weight: 600;
        border: 1px solid #cbd5e1;
        cursor: pointer;
      }
      .btn.primary { background: #2563eb; border-color: #2563eb; color: #ffffff; }
      .btn.outline { background: #ffffff; color: #0f172a; }
    `
  ]
})
export class AddStudentComponent {
  departments = ['CSE', 'ECE', 'IT', 'MECH', 'EEE', 'CIVIL'];
  model: StudentPayload = {
    studentName: '',
    department: 'CSE',
    email: '',
    marks: 85
  };

  isSubmitting = false;
  errorMessage = '';

  constructor(
    private studentApi: StudentApiService,
    private router: Router
  ) {}

  onSubmit(): void {
    this.isSubmitting = true;
    this.errorMessage = '';

    this.studentApi
      .addStudent(this.model)
      .pipe(finalize(() => (this.isSubmitting = false)))
      .subscribe({
        next: () => {
          this.router.navigate(['/students']);
        },
        error: (err: Error) => {
          this.errorMessage = err.message;
        }
      });
  }
}
