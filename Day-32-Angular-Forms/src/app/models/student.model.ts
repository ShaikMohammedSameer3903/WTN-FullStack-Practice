export interface StudentRegistrationPayload {
  studentName: string;
  department: string;
  email: string;
  marks: number;
}

export interface StudentResponse extends StudentRegistrationPayload {
  studentId: number;
}
