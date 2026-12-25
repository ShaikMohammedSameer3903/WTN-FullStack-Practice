import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-student',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './student.component.html',
  styleUrl: './student.component.css'
})
export class StudentComponent {
  // Data properties used with Interpolation {{ }} & Two-Way Binding [(ngModel)]
  studentId = 101;
  studentName = 'Aarav Sharma';
  department = 'CSE';
  email = 'aarav.sharma@wipro.edu';
  marks = 88;
  bio = 'Full-stack trainee focusing on Spring Boot microservices and Angular.';
  isEnrollmentActive = true;

  // Property binding targets
  avatarUrl = 'https://api.dicebear.com/9.x/initials/svg?seed=Aarav%20Sharma';
  departments: string[] = ['CSE', 'ECE', 'IT', 'MECH', 'EEE', 'CIVIL'];

  // Event log to demonstrate Event Binding ( )
  lastEventMessage = 'Profile loaded. Edit fields or trigger actions below.';

  get grade(): string {
    if (this.marks >= 90) return 'A+';
    if (this.marks >= 80) return 'A';
    if (this.marks >= 70) return 'B';
    if (this.marks >= 60) return 'C';
    return this.marks >= 50 ? 'D' : 'F';
  }

  get cgpa(): string {
    return (this.marks / 10).toFixed(2);
  }

  get isBonusDisabled(): boolean {
    return !this.isEnrollmentActive || this.marks >= 100;
  }

  // Event binding handlers
  addBonusMarks(): void {
    if (this.marks < 100) {
      this.marks = Math.min(100, this.marks + 2);
      this.lastEventMessage = `Added +2 bonus marks. Updated score: ${this.marks}`;
    }
  }

  toggleEnrollment(): void {
    this.isEnrollmentActive = !this.isEnrollmentActive;
    this.lastEventMessage = `Enrollment status changed to ${
      this.isEnrollmentActive ? 'Active' : 'Inactive'
    }`;
  }

  onDepartmentChange(newDept: string): void {
    this.department = newDept;
    this.lastEventMessage = `Department switched to ${newDept}`;
  }

  onNameInput(): void {
    this.avatarUrl = `https://api.dicebear.com/9.x/initials/svg?seed=${encodeURIComponent(
      this.studentName || 'Student'
    )}`;
  }

  resetProfile(): void {
    this.studentName = 'Aarav Sharma';
    this.department = 'CSE';
    this.email = 'aarav.sharma@wipro.edu';
    this.marks = 88;
    this.bio = 'Full-stack trainee focusing on Spring Boot microservices and Angular.';
    this.isEnrollmentActive = true;
    this.onNameInput();
    this.lastEventMessage = 'Profile reset to default student values.';
  }
}
