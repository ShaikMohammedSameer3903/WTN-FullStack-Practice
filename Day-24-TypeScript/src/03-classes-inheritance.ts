/**
 * Day 24 - Exercise 3: Classes, Inheritance, and Array of Student Objects
 * Demonstrates base Person class, Student subclass implementing StudentRecord,
 * GraduateStudent subclass, access modifiers, and displaying a Student[] roster.
 */

import { calculateGrade } from './01-fundamentals';
import { StudentRecord } from './02-interfaces';

export class Person {
  constructor(
    public name: string,
    protected age: number
  ) {}

  describe(): string {
    return `${this.name} (Age ${this.age})`;
  }
}

export class Student extends Person implements StudentRecord {
  public readonly id: number;
  public studentName: string;
  public department: string;
  public email?: string;
  private _marks: number;

  constructor(
    id: number,
    studentName: string,
    age: number,
    department: string,
    marks: number,
    email?: string
  ) {
    super(studentName, age);
    this.id = id;
    this.studentName = studentName;
    this.department = department;
    this._marks = Student.validateMarks(marks);
    this.email = email;
  }

  private static validateMarks(marks: number): number {
    if (marks < 0 || marks > 100) {
      throw new Error(`Marks must be between 0 and 100 (received ${marks})`);
    }
    return marks;
  }

  get marks(): number {
    return this._marks;
  }

  set marks(value: number) {
    this._marks = Student.validateMarks(value);
  }

  getGrade(): string {
    return calculateGrade(this._marks);
  }

  getCgpa(): number {
    return Number((this._marks / 10).toFixed(2));
  }

  override describe(): string {
    return `#${this.id} ${super.describe()} | Dept: ${this.department} | Marks: ${this._marks} (${this.getGrade()}, CGPA ${this.getCgpa()})`;
  }
}

export class GraduateStudent extends Student {
  constructor(
    id: number,
    studentName: string,
    age: number,
    department: string,
    marks: number,
    public readonly thesisTitle: string,
    email?: string
  ) {
    super(id, studentName, age, department, marks, email);
  }

  override describe(): string {
    return `${super.describe()} | Thesis: "${this.thesisTitle}"`;
  }
}

export function displayStudents(roster: Student[]): void {
  console.log('\n=== 4. Classes, Inheritance & Student Array Display ===');
  console.log(`Total Students in Roster: ${roster.length}`);

  roster.forEach((student, index) => {
    console.log(`  ${index + 1}. ${student.describe()}`);
  });

  const average =
    roster.reduce((sum, student) => sum + student.marks, 0) / roster.length;
  const topStudent = roster.reduce((best, current) =>
    current.marks > best.marks ? current : best
  );

  console.log(`Class Average Marks: ${average.toFixed(2)}`);
  console.log(`Top Performer: ${topStudent.studentName} with ${topStudent.marks} marks`);
}

export function runClassesAndInheritanceDemo(): void {
  const students: Student[] = [
    new Student(1, 'Aarav Sharma', 21, 'CSE', 92, 'aarav.sharma@wipro.edu'),
    new Student(2, 'Priya Nair', 20, 'ECE', 88, 'priya.nair@wipro.edu'),
    new Student(3, 'Rohan Verma', 22, 'IT', 76, 'rohan.verma@wipro.edu'),
    new Student(4, 'Sneha Reddy', 21, 'CSE', 95, 'sneha.reddy@wipro.edu'),
    new GraduateStudent(
      5,
      'Vikram Iyer',
      23,
      'MECH',
      84,
      'Predictive Maintenance with IoT Sensors',
      'vikram.iyer@wipro.edu'
    ),
  ];

  // Update marks via setter to verify validation & encapsulation
  students[2].marks = 79;

  displayStudents(students);
}
