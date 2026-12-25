import { Component, Input } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { finalize } from 'rxjs';
import { StudentRegistrationPayload } from '../../models/student.model';
import { StudentRegistrationService } from '../../services/student-registration.service';

@Component({
  selector: 'app-template-student-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './template-student-form.component.html',
  styleUrl: './template-student-form.component.css'
})
export class TemplateStudentFormComponent {
  @Input() jwtToken = '';

  departments = ['CSE', 'ECE', 'IT', 'MECH', 'EEE', 'CIVIL'];
  model: StudentRegistrationPayload = {
    studentName: '',
    department: 'CSE',
    email: '',
    marks: 85
  };

  isSubmitting = false;
  successMessage = '';
  errorMessage = '';

  constructor(private registrationService: StudentRegistrationService) {}

  onSubmit(form: NgForm): void {
    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    this.successMessage = '';
    this.errorMessage = '';

    this.registrationService
      .registerStudent({ ...this.model }, this.jwtToken)
      .pipe(finalize(() => (this.isSubmitting = false)))
      .subscribe({
        next: (created) => {
          this.successMessage = `Registered #${created.studentId} (${created.studentName}) via Template-Driven Form.`;
          form.resetForm({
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
