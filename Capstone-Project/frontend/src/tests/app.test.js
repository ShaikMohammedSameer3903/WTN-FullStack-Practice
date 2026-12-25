import test from 'node:test';
import assert from 'node:assert/strict';
import {
  validateLoginForm,
  validateStudentForm,
  validateCourseForm,
  validateMarkForm,
  hasRole
} from '../utils/validators.js';
import {
  decodeJwtPayload,
  isJwtExpired,
  saveAuthSession,
  getAuthToken,
  getAuthUser,
  clearAuthSession
} from '../utils/tokenStorage.js';
import { attachAuthInterceptors } from '../api/httpClient.js';

function makeFakeJwt(payloadObj) {
  const encode = (obj) => Buffer.from(JSON.stringify(obj)).toString('base64url');
  return `${encode({ alg: 'HS256', typ: 'JWT' })}.${encode(payloadObj)}.sig`;
}

test('validateLoginForm rejects empty credentials and accepts valid input', () => {
  const invalid = validateLoginForm({ username: '', password: '12' });
  assert.ok(invalid.username);
  assert.ok(invalid.password);

  const valid = validateLoginForm({ username: 'admin', password: 'Admin@123' });
  assert.deepEqual(valid, {});
});

test('validateStudentForm enforces roll pattern, email, and 0..100 marks', () => {
  const invalid = validateStudentForm({
    rollNumber: 'bad!',
    studentName: 'A',
    department: '',
    email: 'not-an-email',
    marks: 105,
    phone: '123'
  });
  assert.ok(invalid.rollNumber);
  assert.ok(invalid.studentName);
  assert.ok(invalid.department);
  assert.ok(invalid.email);
  assert.ok(invalid.marks);
  assert.ok(invalid.phone);

  const valid = validateStudentForm({
    rollNumber: 'WTN2026CSE001',
    studentName: 'Aarav Verma',
    department: 'CSE',
    email: 'aarav@wipro.edu',
    marks: 88,
    phone: '9876543210'
  });
  assert.deepEqual(valid, {});
});

test('validateCourseForm and validateMarkForm check bounds and formats', () => {
  const badCourse = validateCourseForm({
    courseCode: '123',
    courseName: 'AI',
    department: 'CSE',
    credits: 9,
    instructorName: 'X',
    maxCapacity: 2
  });
  assert.ok(badCourse.courseCode);
  assert.ok(badCourse.credits);
  assert.ok(badCourse.maxCapacity);

  const badMark = validateMarkForm({
    studentId: 1,
    studentName: 'Aarav',
    courseId: 1,
    courseCode: 'CS301',
    examType: 'QUIZ',
    marksObtained: 60,
    maxMarks: 50
  });
  assert.ok(badMark.examType);
  assert.ok(badMark.marksObtained);
});

test('tokenStorage decodes JWT, detects expiry, and clears session', () => {
  clearAuthSession();
  const futureExp = Math.floor(Date.now() / 1000) + 3600;
  const validToken = makeFakeJwt({ sub: 'faculty1', role: 'ROLE_FACULTY', exp: futureExp });

  assert.equal(decodeJwtPayload(validToken).sub, 'faculty1');
  assert.equal(isJwtExpired(validToken), false);

  saveAuthSession(validToken, { username: 'faculty1', role: 'ROLE_FACULTY' });
  assert.equal(getAuthToken(), validToken);
  assert.equal(getAuthUser().role, 'ROLE_FACULTY');
  assert.equal(hasRole(getAuthUser(), ['ROLE_ADMIN', 'ROLE_FACULTY']), true);
  assert.equal(hasRole(getAuthUser(), ['ROLE_ADMIN']), false);

  const expiredToken = makeFakeJwt({ sub: 'faculty1', exp: Math.floor(Date.now() / 1000) - 10 });
  assert.equal(isJwtExpired(expiredToken), true);
  clearAuthSession();
  assert.equal(getAuthToken(), null);
});

test('attachAuthInterceptors injects Authorization Bearer header on outgoing requests', async () => {
  let registeredReqHandler = null;
  const fakeAxios = {
    interceptors: {
      request: { use: (fn) => { registeredReqHandler = fn; } },
      response: { use: () => {} }
    }
  };

  attachAuthInterceptors(fakeAxios, () => 'jwt-token-123');
  const updatedConfig = await registeredReqHandler({ headers: {} });
  assert.equal(updatedConfig.headers.Authorization, 'Bearer jwt-token-123');
});
