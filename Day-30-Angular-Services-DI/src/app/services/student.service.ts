import { Injectable } from '@angular/core';
import { NewStudent, Student } from '../models/student.model';

@Injectable({
  providedIn: 'root'
})
export class StudentService {
  private students: Student[] = [
    { studentId: 1, studentName: 'Aarav Sharma', department: 'CSE', email: 'aarav.sharma@wipro.edu', marks: 92 },
    { studentId: 2, studentName: 'Priya Nair', department: 'ECE', email: 'priya.nair@wipro.edu', marks: 88 },
    { studentId: 3, studentName: 'Rohan Verma', department: 'IT', email: 'rohan.verma@wipro.edu', marks: 79 },
    { studentId: 4, studentName: 'Sneha Reddy', department: 'CSE', email: 'sneha.reddy@wipro.edu', marks: 95 }
  ];

  private nextId = 5;

  getStudents(): Student[] {
    return [...this.students];
  }

  getStudentById(id: number): Student | undefined {
    return this.students.find((student) => student.studentId === id);
  }

  addStudent(studentData: NewStudent): Student {
    const created: Student = {
      studentId: this.nextId++,
      ...studentData
    };
    this.students = [...this.students, created];
    return created;
  }

  updateStudent(id: number, updatedData: Partial<NewStudent>): Student | undefined {
    let updatedRecord: Student | undefined;
    this.students = this.students.map((student) => {
      if (student.studentId !== id) {
        return student;
      }
      updatedRecord = { ...student, ...updatedData };
      return updatedRecord;
    });
    return updatedRecord;
  }

  deleteStudent(id: number): boolean {
    const initialLength = this.students.length;
    this.students = this.students.filter((student) => student.studentId !== id);
    return this.students.length < initialLength;
  }
}
