import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { Student } from '../../models/student.model';
import { StudentApiService } from '../../services/student-api.service';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="card">
      <div class="list-header">
        <div>
          <h2>Students (REST API)</h2>
          <p class="subtitle">Loaded via Angular <code>HttpClient</code></p>
        </div>
        <div class="header-actions">
          <button type="button" class="btn outline" (click)="fetchStudents()" [disabled]="isLoading">
            Refresh
          </button>
          <a routerLink="/add-student" class="btn primary">+ Add Student</a>
        </div>
      </div>

      @if (isLoading) {
        <div class="loading-box">Loading students from Spring Boot REST API...</div>
      } @else if (errorMessage) {
        <div class="error-box">
          <p>{{ errorMessage }}</p>
          <button type="button" class="btn outline" (click)="fetchStudents()">Retry</button>
        </div>
      } @else if (students.length === 0) {
        <p class="empty">No students returned by the API.</p>
      } @else {
        <table class="student-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Department</th>
              <th>Marks</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            @for (student of students; track student.studentId) {
              <tr>
                <td>{{ student.studentId }}</td>
                <td>{{ student.studentName }}</td>
                <td>{{ student.department }}</td>
                <td>{{ student.marks }}</td>
                <td class="actions">
                  <a [routerLink]="['/students', student.studentId]" class="btn sm outline">Details</a>
                  <button
                    type="button"
                    class="btn sm danger"
                    (click)="removeStudent(student.studentId)"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            }
          </tbody>
        </table>
      }
    </section>
  `,
  styles: [
    `
      .list-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        flex-wrap: wrap;
        gap: 1rem;
        margin-bottom: 1rem;
      }
      .list-header h2 { margin: 0; }
      .subtitle { margin: 0.2rem 0 0; color: #64748b; font-size: 0.88rem; }
      .header-actions { display: flex; gap: 0.6rem; }
      .btn {
        padding: 0.45rem 0.85rem;
        border-radius: 6px;
        text-decoration: none;
        font-weight: 600;
        border: 1px solid #cbd5e1;
        cursor: pointer;
      }
      .btn.primary { background: #2563eb; border-color: #2563eb; color: #ffffff; }
      .btn.outline { background: #ffffff; color: #0f172a; }
      .btn.sm { padding: 0.3rem 0.6rem; font-size: 0.8rem; }
      .btn.danger { background: #fee2e2; border-color: #fecaca; color: #991b1b; }
      .loading-box { padding: 1rem; background: #eff6ff; color: #1e40af; border-radius: 8px; }
      .error-box {
        padding: 1rem;
        background: #fee2e2;
        color: #991b1b;
        border-radius: 8px;
      }
      .student-table { width: 100%; border-collapse: collapse; }
      .student-table th, .student-table td {
        text-align: left;
        padding: 0.65rem 0.6rem;
        border-bottom: 1px solid #e2e8f0;
      }
      .actions { display: flex; gap: 0.4rem; }
    `
  ]
})
export class StudentListComponent implements OnInit {
  students: Student[] = [];
  isLoading = false;
  errorMessage = '';

  constructor(private studentApi: StudentApiService) {}

  ngOnInit(): void {
    this.fetchStudents();
  }

  fetchStudents(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.studentApi
      .getStudents()
      .pipe(finalize(() => (this.isLoading = false)))
      .subscribe({
        next: (data) => {
          this.students = data;
        },
        error: (err: Error) => {
          this.errorMessage = err.message;
        }
      });
  }

  removeStudent(id: number): void {
    this.studentApi.deleteStudent(id).subscribe({
      next: () => {
        this.students = this.students.filter((s) => s.studentId !== id);
      },
      error: (err: Error) => {
        this.errorMessage = err.message;
      }
    });
  }
}
