import { Component, Input } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { finalize } from 'rxjs';
import { StudentRegistrationPayload } from '../../models/student.model';
import { StudentRegistrationService } from '../../services/student-registration.service';

@Component({
  selector: 'app-reactive-student-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './reactive-student-form.component.html',
  styleUrl: './reactive-student-form.component.css'
})
export class ReactiveStudentFormComponent {
  @Input() jwtToken = '';

  departments = ['CSE', 'ECE', 'IT', 'MECH', 'EEE', 'CIVIL'];
  registrationForm: FormGroup;

  isSubmitting = false;
  successMessage = '';
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private registrationService: StudentRegistrationService
  ) {
    this.registrationForm = this.fb.group({
      studentName: [
        '',
        [Validators.required, Validators.minLength(3), Validators.pattern(/^[A-Za-z ]+$/)]
      ],
      department: ['CSE', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      marks: [85, [Validators.required, Validators.min(0), Validators.max(100)]]
    });
  }

  getControl(controlName: string) {
    return this.registrationForm.get(controlName);
  }

  onSubmit(): void {
    if (this.registrationForm.invalid) {
      this.registrationForm.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    this.successMessage = '';
    this.errorMessage = '';

    const payload = this.registrationForm.getRawValue() as StudentRegistrationPayload;

    this.registrationService
      .registerStudent(payload, this.jwtToken)
      .pipe(finalize(() => (this.isSubmitting = false)))
      .subscribe({
        next: (created) => {
          this.successMessage = `Registered #${created.studentId} (${created.studentName}) via Reactive Form.`;
          this.registrationForm.reset({
            studentName: '',
            department: 'CSE',
            email: '',
            marks: 85
          });
        },
        error: (err: Error) => {
          this.errorMessage = err.message;
        }
      });
  }
}
