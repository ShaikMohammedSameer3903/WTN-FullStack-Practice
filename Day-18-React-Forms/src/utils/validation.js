export const DEPARTMENTS = ['CSE', 'ECE', 'IT', 'EEE', 'MECH', 'CIVIL'];
export const GENDERS = ['Female', 'Male', 'Other'];

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const ROLL_NUMBER_REGEX = /^[A-Z]{2,4}-\d{4}-\d{3}$/;

export function validateStudentForm(values) {
  const errors = {};

  if (!values.studentName?.trim()) {
    errors.studentName = 'Student Name is required.';
  } else if (values.studentName.trim().length < 2) {
    errors.studentName = 'Student Name must be at least 2 characters.';
  }

  const roll = values.rollNumber?.trim().toUpperCase() || '';
  if (!roll) {
    errors.rollNumber = 'Roll Number is required.';
  } else if (!ROLL_NUMBER_REGEX.test(roll)) {
    errors.rollNumber = 'Roll Number must match pattern DEPT-YYYY-NNN (e.g., CSE-2026-001).';
  }

  const email = values.email?.trim() || '';
  if (!email) {
    errors.email = 'Email is required.';
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = 'Enter a valid email address.';
  }

  if (!values.department) {
    errors.department = 'Department is required.';
  }

  if (!values.gender) {
    errors.gender = 'Gender is required.';
  }

  return errors;
}
