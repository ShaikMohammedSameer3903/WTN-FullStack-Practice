import { Component, Inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { Student, StudentPayload } from '../../models/student.model';

export interface StudentDialogData {
  mode: 'create' | 'edit';
  student?: Student;
}

@Component({
  selector: 'app-student-dialog',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule
  ],
  template: `
    <h2 mat-dialog-title>
      {{ data.mode === 'edit' ? 'Edit Student #' + data.student?.studentId : 'Register New Student' }}
    </h2>

    <form [formGroup]="form" (ngSubmit)="save()">
      <mat-dialog-content class="dialog-content">
        <mat-form-field appearance="outline">
          <mat-label>Student Name</mat-label>
          <input matInput formControlName="studentName" placeholder="Aarav Sharma" />
          @if (form.get('studentName')?.hasError('required')) {
            <mat-error>Student name is required</mat-error>
          } @else if (form.get('studentName')?.hasError('minlength')) {
            <mat-error>Minimum 3 characters required</mat-error>
          }
        </mat-form-field>

        <mat-form-field appearance="outline">
          <mat-label>Department</mat-label>
          <mat-select formControlName="department">
            @for (dept of departments; track dept) {
              <mat-option [value]="dept">{{ dept }}</mat-option>
            }
          </mat-select>
        </mat-form-field>

        <mat-form-field appearance="outline">
          <mat-label>Email</mat-label>
          <input matInput type="email" formControlName="email" placeholder="student@wipro.edu" />
          @if (form.get('email')?.hasError('required')) {
            <mat-error>Email is required</mat-error>
          } @else if (form.get('email')?.hasError('email')) {
            <mat-error>Enter a valid email</mat-error>
          }
        </mat-form-field>

        <mat-form-field appearance="outline">
          <mat-label>Marks (0 - 100)</mat-label>
          <input matInput type="number" formControlName="marks" />
          @if (form.get('marks')?.hasError('required')) {
            <mat-error>Marks are required</mat-error>
          } @else if (form.get('marks')?.hasError('min') || form.get('marks')?.hasError('max')) {
            <mat-error>Marks must be between 0 and 100</mat-error>
          }
        </mat-form-field>
      </mat-dialog-content>

      <mat-dialog-actions align="end">
        <button mat-button type="button" (click)="dialogRef.close()">Cancel</button>
        <button mat-raised-button color="primary" type="submit" [disabled]="form.invalid">
          {{ data.mode === 'edit' ? 'Update' : 'Create' }}
        </button>
      </mat-dialog-actions>
    </form>
  `,
  styles: [
    `
      .dialog-content {
        display: flex;
        flex-direction: column;
        gap: 0.75rem;
        min-width: 360px;
        padding-top: 0.5rem;
      }
    `
  ]
})
export class StudentDialogComponent {
  departments = ['CSE', 'ECE', 'IT', 'MECH', 'EEE', 'CIVIL'];
  form: FormGroup;

  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<StudentDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: StudentDialogData
  ) {
    this.form = this.fb.group({
      studentName: [data.student?.studentName ?? '', [Validators.required, Validators.minLength(3)]],
      department: [data.student?.department ?? 'CSE', [Validators.required]],
      email: [data.student?.email ?? '', [Validators.required, Validators.email]],
      marks: [data.student?.marks ?? 85, [Validators.required, Validators.min(0), Validators.max(100)]]
    });
  }

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.dialogRef.close(this.form.getRawValue() as StudentPayload);
  }
}
