/**
 * Day 24 - Exercise 2: TypeScript Interfaces
 * Demonstrates object contracts, readonly properties, optional fields,
 * and function type interfaces.
 */

export interface Identifiable {
  readonly id: number;
}

export interface StudentRecord extends Identifiable {
  studentName: string;
  department: string;
  marks: number;
  email?: string;
}

export interface GradeEvaluator {
  (marks: number): string;
}

export interface DepartmentSummary {
  department: string;
  studentCount: number;
  averageMarks: number;
}

export function printStudentRecord(student: StudentRecord): void {
  const emailDisplay = student.email ?? 'N/A';
  console.log(
    `  [${student.id}] ${student.studentName} | Dept: ${student.department} | Marks: ${student.marks} | Email: ${emailDisplay}`
  );
}

export function summarizeByDepartment(records: StudentRecord[]): DepartmentSummary[] {
  const grouped = new Map<string, number[]>();

  for (const record of records) {
    const existing = grouped.get(record.department) ?? [];
    existing.push(record.marks);
    grouped.set(record.department, existing);
  }

  const summaries: DepartmentSummary[] = [];
  grouped.forEach((scores, department) => {
    const sum = scores.reduce((acc, value) => acc + value, 0);
    summaries.push({
      department,
      studentCount: scores.length,
      averageMarks: Number((sum / scores.length).toFixed(2)),
    });
  });

  return summaries;
}

export function runInterfacesDemo(): void {
  console.log('\n=== 3. Interfaces & Readonly Contracts ===');

  const evaluatePass: GradeEvaluator = (marks: number): string =>
    marks >= 50 ? 'PASS' : 'FAIL';

  const sampleRecords: StudentRecord[] = [
    { id: 1, studentName: 'Aarav Sharma', department: 'CSE', marks: 92, email: 'aarav.sharma@wipro.edu' },
    { id: 2, studentName: 'Priya Nair', department: 'ECE', marks: 88, email: 'priya.nair@wipro.edu' },
    { id: 3, studentName: 'Rohan Verma', department: 'IT', marks: 76 },
    { id: 4, studentName: 'Sneha Reddy', department: 'CSE', marks: 95, email: 'sneha.reddy@wipro.edu' },
  ];

  for (const record of sampleRecords) {
    printStudentRecord(record);
    console.log(`      Result: ${evaluatePass(record.marks)}`);
  }

  console.log('Department Summaries:', summarizeByDepartment(sampleRecords));
}
