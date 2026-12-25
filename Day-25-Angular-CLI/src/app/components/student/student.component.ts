import { Component } from '@angular/core';

interface StudentSummary {
  studentId: number;
  studentName: string;
  department: string;
  email: string;
  marks: number;
}

@Component({
  selector: 'app-student',
  standalone: true,
  templateUrl: './student.component.html',
  styleUrl: './student.component.css'
})
export class StudentComponent {
  heading = 'Registered Cohort Students';

  students: StudentSummary[] = [
    { studentId: 1, studentName: 'Aarav Sharma', department: 'CSE', email: 'aarav.sharma@wipro.edu', marks: 92 },
    { studentId: 2, studentName: 'Priya Nair', department: 'ECE', email: 'priya.nair@wipro.edu', marks: 88 },
    { studentId: 3, studentName: 'Rohan Verma', department: 'IT', email: 'rohan.verma@wipro.edu', marks: 79 },
    { studentId: 4, studentName: 'Sneha Reddy', department: 'CSE', email: 'sneha.reddy@wipro.edu', marks: 95 }
  ];
}
