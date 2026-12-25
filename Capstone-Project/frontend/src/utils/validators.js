const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ROLL_REGEX = /^[A-Z0-9-]{4,30}$/;
const COURSE_CODE_REGEX = /^[A-Z]{2,5}[0-9]{3}$/;
const PHONE_REGEX = /^[0-9]{10,15}$/;

export function validateLoginForm({ username, password }) {
  const errors = {};
  if (!username || !username.trim()) {
    errors.username = 'Username is required';
  }
  if (!password || password.length < 4) {
    errors.password = 'Password is required (min 4 characters)';
  }
  return errors;
}

export function validateRegisterAccountForm({ username, password, fullName, email }) {
  const errors = {};
  if (!username || username.trim().length < 3) {
    errors.username = 'Username must be at least 3 characters';
  }
  if (!password || password.length < 6) {
    errors.password = 'Password must be at least 6 characters';
  }
  if (!fullName || fullName.trim().length < 2) {
    errors.fullName = 'Full name is required';
  }
  if (!email || !EMAIL_REGEX.test(email.trim())) {
    errors.email = 'Valid email address is required';
  }
  return errors;
}

export function validateStudentForm({ rollNumber, studentName, department, email, marks, phone }) {
  const errors = {};
  const normalizedRoll = (rollNumber || '').trim().toUpperCase();
  if (!ROLL_REGEX.test(normalizedRoll)) {
    errors.rollNumber = 'Roll number must be 4-30 uppercase alphanumeric/hyphen chars (e.g. WTN2026CSE001)';
  }
  if (!studentName || studentName.trim().length < 2) {
    errors.studentName = 'Student name must be at least 2 characters';
  }
  if (!department || !department.trim()) {
    errors.department = 'Department is required';
  }
  if (!email || !EMAIL_REGEX.test(email.trim())) {
    errors.email = 'Valid email address is required';
  }
  const numericMarks = Number(marks);
  if (marks === '' || marks === null || marks === undefined || Number.isNaN(numericMarks) || numericMarks < 0 || numericMarks > 100) {
    errors.marks = 'Marks must be between 0 and 100';
  }
  if (phone && phone.trim() && !PHONE_REGEX.test(phone.trim())) {
    errors.phone = 'Phone must be 10-15 digits';
  }
  return errors;
}

export function validateCourseForm({ courseCode, courseName, department, credits, instructorName, maxCapacity }) {
  const errors = {};
  const normalizedCode = (courseCode || '').trim().toUpperCase();
  if (!COURSE_CODE_REGEX.test(normalizedCode)) {
    errors.courseCode = 'Course code must look like CS301 or IT204';
  }
  if (!courseName || courseName.trim().length < 3) {
    errors.courseName = 'Course name must be at least 3 characters';
  }
  if (!department || !department.trim()) {
    errors.department = 'Department is required';
  }
  const numCredits = Number(credits);
  if (Number.isNaN(numCredits) || numCredits < 1 || numCredits > 6) {
    errors.credits = 'Credits must be between 1 and 6';
  }
  if (!instructorName || instructorName.trim().length < 2) {
    errors.instructorName = 'Instructor name is required';
  }
  const numCap = Number(maxCapacity);
  if (Number.isNaN(numCap) || numCap < 5 || numCap > 500) {
    errors.maxCapacity = 'Max capacity must be between 5 and 500';
  }
  return errors;
}

export function validateMarkForm({ studentId, studentName, courseId, courseCode, examType, marksObtained, maxMarks }) {
  const errors = {};
  if (!studentId || Number(studentId) <= 0) {
    errors.studentId = 'Valid student is required';
  }
  if (!studentName || !studentName.trim()) {
    errors.studentName = 'Student name is required';
  }
  if (!courseId || Number(courseId) <= 0) {
    errors.courseId = 'Valid course is required';
  }
  if (!courseCode || !courseCode.trim()) {
    errors.courseCode = 'Course code is required';
  }
  if (!['INTERNAL', 'MIDTERM', 'FINAL'].includes(examType)) {
    errors.examType = 'Exam type must be INTERNAL, MIDTERM, or FINAL';
  }
  const obtained = Number(marksObtained);
  const max = Number(maxMarks);
  if (Number.isNaN(max) || max < 10 || max > 100) {
    errors.maxMarks = 'Max marks must be between 10 and 100';
  }
  if (marksObtained === '' || marksObtained === null || Number.isNaN(obtained) || obtained < 0 || obtained > max) {
    errors.marksObtained = `Marks obtained must be between 0 and ${Number.isNaN(max) ? 100 : max}`;
  }
  return errors;
}

export function hasRole(user, allowedRoles) {
  return Boolean(user && allowedRoles.includes(user.role));
}
