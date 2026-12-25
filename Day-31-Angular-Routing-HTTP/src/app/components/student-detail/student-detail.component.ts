import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { Student } from '../../models/student.model';
import { StudentApiService } from '../../services/student-api.service';

@Component({
  selector: 'app-student-detail',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="card">
      <a routerLink="/students" class="back-link">&larr; Back to Students</a>

      @if (isLoading) {
        <div class="loading-box">Fetching student #{{ studentId }}...</div>
      } @else if (errorMessage) {
        <div class="error-box">{{ errorMessage }}</div>
      } @else if (student) {
        <h2>{{ student.studentName }}</h2>
        <dl class="detail-grid">
          <dt>Student ID</dt>
          <dd>{{ student.studentId }}</dd>
          <dt>Department</dt>
          <dd>{{ student.department }}</dd>
          <dt>Email</dt>
          <dd>{{ student.email }}</dd>
          <dt>Marks</dt>
          <dd>{{ student.marks }} / 100</dd>
          @if (student.totalCgpa !== undefined) {
            <dt>CGPA</dt>
            <dd>{{ student.totalCgpa }}</dd>
          }
        </dl>
      }
    </section>
  `,
  styles: [
    `
      .back-link { display: inline-block; margin-bottom: 1rem; color: #2563eb; text-decoration: none; font-weight: 600; }
      .loading-box { padding: 1rem; background: #eff6ff; color: #1e40af; border-radius: 8px; }
      .error-box { padding: 1rem; background: #fee2e2; color: #991b1b; border-radius: 8px; }
      .detail-grid {
        display: grid;
        grid-template-columns: 160px 1fr;
        gap: 0.6rem 1rem;
        margin-top: 1rem;
      }
      dt { font-weight: 600; color: #475569; }
      dd { margin: 0; }
    `
  ]
})
export class StudentDetailComponent implements OnInit {
  studentId = 0;
  student: Student | null = null;
  isLoading = false;
  errorMessage = '';

  constructor(
    private route: ActivatedRoute,
    private studentApi: StudentApiService
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      const id = Number(params.get('id'));
      if (!Number.isFinite(id) || id <= 0) {
        this.errorMessage = 'Invalid student ID in route parameter.';
        return;
      }
      this.studentId = id;
      this.loadStudent(id);
    });
  }

  private loadStudent(id: number): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.studentApi
      .getStudentById(id)
      .pipe(finalize(() => (this.isLoading = false)))
      .subscribe({
        next: (data) => {
          this.student = data;
        },
        error: (err: Error) => {
          this.errorMessage = err.message;
        }
      });
  }
}
