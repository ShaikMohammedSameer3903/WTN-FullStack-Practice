import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, catchError, map, throwError } from 'rxjs';
import { LoginResponse, PageResponse, Student, StudentPayload } from '../models/student.model';
import { TOKEN_STORAGE_KEY } from '../interceptors/auth.interceptor';

@Injectable({
  providedIn: 'root'
})
export class StudentApiService {
  private readonly studentsUrl = 'http://localhost:8082/api/students';
  private readonly loginUrl = 'http://localhost:8082/api/auth/login';

  constructor(private http: HttpClient) {}

  login(username: string, password: string): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(this.loginUrl, { username, password }).pipe(
      map((res) => {
        if (res.token) {
          localStorage.setItem(TOKEN_STORAGE_KEY, res.token);
        }
        return res;
      }),
      catchError(this.handleError)
    );
  }

  logout(): void {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
  }

  hasToken(): boolean {
    return Boolean(localStorage.getItem(TOKEN_STORAGE_KEY));
  }

  getStudents(): Observable<Student[]> {
    return this.http
      .get<PageResponse<Student> | Student[]>(`${this.studentsUrl}?page=0&size=20&sortBy=studentId&sortDir=asc`)
      .pipe(
        map((response) => (Array.isArray(response) ? response : response.content ?? [])),
        catchError(this.handleError)
      );
  }

  getStudentById(id: number): Observable<Student> {
    return this.http.get<Student>(`${this.studentsUrl}/${id}`).pipe(catchError(this.handleError));
  }

  addStudent(payload: StudentPayload): Observable<Student> {
    return this.http.post<Student>(this.studentsUrl, payload).pipe(catchError(this.handleError));
  }

  deleteStudent(id: number): Observable<void> {
    return this.http.delete<void>(`${this.studentsUrl}/${id}`).pipe(catchError(this.handleError));
  }

  private handleError(error: HttpErrorResponse): Observable<never> {
    let message = 'Unexpected API error occurred.';
    if (error.status === 0) {
      message = 'Cannot reach Spring Boot API at http://localhost:8082. Ensure Day-01 backend is running.';
    } else if (error.status === 401) {
      message = 'Unauthorized (401). Sign in on the Home tab to store a valid JWT Bearer token.';
    } else if (error.status === 404) {
      message = 'Student record not found (404).';
    } else if (error.error?.message) {
      message = error.error.message;
    } else {
      message = `HTTP ${error.status}: ${error.statusText || 'Request failed'}`;
    }
    return throwError(() => new Error(message));
  }
}
