export interface Student {
  studentId: number;
  studentName: string;
  department: string;
  email: string;
  marks: number;
  totalCgpa?: number;
}

export interface StudentPayload {
  studentName: string;
  department: string;
  email: string;
  marks: number;
}

export interface PageResponse<T> {
  content: T[];
  totalElements: number;
}

export interface LoginResponse {
  username: string;
  role: string;
  token: string;
}
