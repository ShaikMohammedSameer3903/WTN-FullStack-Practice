import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Student } from '../../models/student.model';
import { ChildComponent } from '../child/child.component';
import { StudentCardComponent } from '../student-card/student-card.component';

@Component({
  selector: 'app-parent',
  standalone: true,
  imports: [FormsModule, ChildComponent, StudentCardComponent],
  templateUrl: './parent.component.html',
  styleUrl: './parent.component.css'
})
export class ParentComponent {
  announcement = 'Complete Angular Day 28 component communication exercises.';
  childNotifications: string[] = [];
  selectedStudent: Student | null = null;

  students: Student[] = [
    { studentId: 1, studentName: 'Aarav Sharma', department: 'CSE', email: 'aarav.sharma@wipro.edu', marks: 92 },
    { studentId: 2, studentName: 'Priya Nair', department: 'ECE', email: 'priya.nair@wipro.edu', marks: 88 },
    { studentId: 3, studentName: 'Rohan Verma', department: 'IT', email: 'rohan.verma@wipro.edu', marks: 76 },
    { studentId: 4, studentName: 'Sneha Reddy', department: 'CSE', email: 'sneha.reddy@wipro.edu', marks: 95 },
    { studentId: 5, studentName: 'Vikram Iyer', department: 'MECH', email: 'vikram.iyer@wipro.edu', marks: 84 }
  ];

  handleChildNotification(message: string): void {
    this.childNotifications = [`Child says: "${message}"`, ...this.childNotifications];
  }

  handleStudentSelected(student: Student): void {
    this.selectedStudent = student;
    this.childNotifications = [
      `Selected student #${student.studentId} (${student.studentName}) from StudentCard`,
      ...this.childNotifications
    ];
  }

  handleAwardBonus(studentId: number): void {
    this.students = this.students.map((student) =>
      student.studentId === studentId
        ? { ...student, marks: Math.min(100, student.marks + 2) }
        : student
    );
    if (this.selectedStudent?.studentId === studentId) {
      this.selectedStudent =
        this.students.find((s) => s.studentId === studentId) ?? this.selectedStudent;
    }
    this.childNotifications = [
      `Awarded +2 bonus marks to student #${studentId}`,
      ...this.childNotifications
    ];
  }
}
