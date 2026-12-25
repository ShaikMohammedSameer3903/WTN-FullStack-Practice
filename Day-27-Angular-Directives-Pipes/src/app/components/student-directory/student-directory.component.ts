import { Component } from '@angular/core';
import {
  CurrencyPipe,
  DatePipe,
  DecimalPipe,
  LowerCasePipe,
  NgClass,
  NgFor,
  NgIf,
  NgStyle,
  NgSwitch,
  NgSwitchCase,
  NgSwitchDefault,
  UpperCasePipe
} from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface StudentItem {
  studentId: number;
  studentName: string;
  department: 'CSE' | 'ECE' | 'IT' | 'MECH';
  email: string;
  marks: number;
  cgpa: number;
  scholarshipFee: number;
  enrolledDate: Date;
}

@Component({
  selector: 'app-student-directory',
  standalone: true,
  imports: [
    FormsModule,
    NgIf,
    NgFor,
    NgSwitch,
    NgSwitchCase,
    NgSwitchDefault,
    NgClass,
    NgStyle,
    UpperCasePipe,
    LowerCasePipe,
    DatePipe,
    CurrencyPipe,
    DecimalPipe
  ],
  templateUrl: './student-directory.component.html',
  styleUrl: './student-directory.component.css'
})
export class StudentDirectoryComponent {
  selectedDepartment = 'ALL';
  syntaxMode: 'modern' | 'legacy' = 'modern';
  departments: string[] = ['ALL', 'CSE', 'ECE', 'IT', 'MECH', 'CIVIL'];

  students: StudentItem[] = [
    {
      studentId: 1,
      studentName: 'Aarav Sharma',
      department: 'CSE',
      email: 'AARAV.SHARMA@WIPRO.EDU',
      marks: 92,
      cgpa: 9.2,
      scholarshipFee: 45000,
      enrolledDate: new Date(2026, 6, 15)
    },
    {
      studentId: 2,
      studentName: 'Priya Nair',
      department: 'ECE',
      email: 'PRIYA.NAIR@WIPRO.EDU',
      marks: 86,
      cgpa: 8.64,
      scholarshipFee: 35000,
      enrolledDate: new Date(2026, 6, 18)
    },
    {
      studentId: 3,
      studentName: 'Rohan Verma',
      department: 'IT',
      email: 'ROHAN.VERMA@WIPRO.EDU',
      marks: 74,
      cgpa: 7.42,
      scholarshipFee: 20000,
      enrolledDate: new Date(2026, 7, 2)
    },
    {
      studentId: 4,
      studentName: 'Sneha Reddy',
      department: 'CSE',
      email: 'SNEHA.REDDY@WIPRO.EDU',
      marks: 95,
      cgpa: 9.52,
      scholarshipFee: 50000,
      enrolledDate: new Date(2026, 7, 10)
    },
    {
      studentId: 5,
      studentName: 'Karan Mehta',
      department: 'MECH',
      email: 'KARAN.MEHTA@WIPRO.EDU',
      marks: 48,
      cgpa: 4.8,
      scholarshipFee: 0,
      enrolledDate: new Date(2026, 7, 19)
    }
  ];

  get filteredStudents(): StudentItem[] {
    if (this.selectedDepartment === 'ALL') {
      return this.students;
    }
    return this.students.filter((s) => s.department === this.selectedDepartment);
  }

  getStanding(marks: number): 'distinction' | 'merit' | 'needs-help' {
    if (marks >= 85) return 'distinction';
    if (marks >= 60) return 'merit';
    return 'needs-help';
  }
}
