/**
 * Day 24 - Exercise 1: TypeScript Fundamentals
 * Covers variables, primitive types, arrays, tuples, enums, unions,
 * typed functions, loops, conditions, and generics.
 */

export enum Department {
  CSE = 'CSE',
  ECE = 'ECE',
  IT = 'IT',
  MECH = 'MECH',
  EEE = 'EEE',
}

export type StudentCode = number | string;

/**
 * Evaluates a letter grade from numeric marks using conditional branching.
 */
export function calculateGrade(marks: number, bonusMarks: number = 0): string {
  const total = Math.min(100, marks + bonusMarks);
  if (total >= 90) {
    return 'A+';
  } else if (total >= 80) {
    return 'A';
  } else if (total >= 70) {
    return 'B';
  } else if (total >= 60) {
    return 'C';
  } else if (total >= 50) {
    return 'D';
  }
  return 'F';
}

/**
 * Formats a student label with an optional email parameter.
 */
export function formatStudentLabel(name: string, email?: string): string {
  return email ? `${name} <${email}>` : name;
}

/**
 * Generic helper that wraps any value in a typed array.
 */
export function wrapInArray<T>(item: T): T[] {
  return [item];
}

/**
 * Safely narrows an unknown value before formatting it.
 */
export function describeUnknownInput(value: unknown): string {
  if (typeof value === 'string') {
    return `String(${value.toUpperCase()})`;
  }
  if (typeof value === 'number') {
    return `Number(${value.toFixed(2)})`;
  }
  return `Other(${String(value)})`;
}

export function runFundamentalsDemo(): void {
  console.log('=== 1. Variables, Data Types, Tuples, Unions & Enums ===');

  const cohortName: string = 'Wipro TalentNext Full-Stack';
  let activeCount: number = 5;
  const isLabActive: boolean = true;
  let studentCode: StudentCode = 101;
  studentCode = 'WTN-101';

  const topEntry: [number, string, Department] = [1, 'Aarav Sharma', Department.CSE];

  console.log(`Cohort: ${cohortName} | Active: ${isLabActive} | Count: ${activeCount}`);
  console.log(`Union StudentCode: ${studentCode}`);
  console.log(`Tuple Top Entry: #${topEntry[0]} ${topEntry[1]} (${topEntry[2]})`);
  console.log('Unknown narrowing:', describeUnknownInput('typescript'), '|', describeUnknownInput(92.5));

  console.log('\n=== 2. Arrays, Loops, Conditions & Functions ===');

  const departments: string[] = ['CSE', 'ECE', 'IT', 'MECH', 'EEE'];
  const marksList: number[] = [92, 85, 76, 64, 48];

  // Classic for loop
  let totalMarks = 0;
  for (let i = 0; i < marksList.length; i++) {
    totalMarks += marksList[i];
  }
  const averageMarks = totalMarks / marksList.length;
  console.log(`Departments (${departments.length}): ${departments.join(', ')}`);
  console.log(`Average Marks: ${averageMarks.toFixed(1)}`);

  // for...of loop with switch condition
  for (const score of marksList) {
    const grade = calculateGrade(score);
    let status: string;
    switch (grade) {
      case 'A+':
      case 'A':
        status = 'Distinction';
        break;
      case 'B':
      case 'C':
        status = 'First/Second Class';
        break;
      case 'D':
        status = 'Pass';
        break;
      default:
        status = 'Needs Improvement';
    }
    console.log(`  Score ${score} -> Grade ${grade} (${status})`);
  }

  // while loop countdown example
  let retryStep = 3;
  const steps: string[] = [];
  while (retryStep > 0) {
    steps.push(`Check-${retryStep}`);
    retryStep--;
  }
  console.log('While loop steps:', steps.join(' -> '));

  // Filter & generics
  const distinctionScores = marksList.filter((m) => m >= 80);
  console.log('Distinction Scores (>= 80):', distinctionScores);
  console.log('Optional param function:', formatStudentLabel('Priya Nair', 'priya.nair@wipro.edu'));
  console.log('Generic wrapInArray<string>:', wrapInArray<string>('Angular'));
}
