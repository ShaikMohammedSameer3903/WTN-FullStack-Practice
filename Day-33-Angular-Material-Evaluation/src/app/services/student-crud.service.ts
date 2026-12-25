import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Observable, catchError, map, throwError } from 'rxjs';
import { LoginResponse, PageResponse, Student, StudentPayload } from '../models/student.model';

const TOKEN_KEY = 'wtn_material_jwt_token';

@Injectable({
  providedIn: 'root'
})
export class StudentCrudService {
  private readonly studentsUrl = 'http://localhost:8082/api/students';
  private readonly loginUrl = 'http://localhost:8082/api/auth/login';

  constructor(private http: HttpClient) {}

  login(username: string, password: string): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(this.loginUrl, { username, password }).pipe(
      map((res) => {
        if (res.token) {
          localStorage.setItem(TOKEN_KEY, res.token);
        }
        return res;
      }),
      catchError(this.handleError)
    );
  }

  hasToken(): boolean {
    return Boolean(localStorage.getItem(TOKEN_KEY));
  }

  clearToken(): void {
    localStorage.removeItem(TOKEN_KEY);
  }

  getStudents(): Observable<Student[]> {
    return this.http
      .get<PageResponse<Student> | Student[]>(
        `${this.studentsUrl}?page=0&size=100&sortBy=studentId&sortDir=asc`,
        { headers: this.authHeaders() }
      )
      .pipe(
        map((res) => (Array.isArray(res) ? res : res.content ?? [])),
        catchError(this.handleError)
      );
  }

  createStudent(payload: StudentPayload): Observable<Student> {
    return this.http
      .post<Student>(this.studentsUrl, payload, { headers: this.authHeaders() })
      .pipe(catchError(this.handleError));
  }

  updateStudent(id: number, payload: StudentPayload): Observable<Student> {
    return this.http
      .put<Student>(`${this.studentsUrl}/${id}`, payload, { headers: this.authHeaders() })
      .pipe(catchError(this.handleError));
  }

  deleteStudent(id: number): Observable<void> {
    return this.http
      .delete<void>(`${this.studentsUrl}/${id}`, { headers: this.authHeaders() })
      .pipe(catchError(this.handleError));
  }

  private authHeaders(): HttpHeaders {
    const token = localStorage.getItem(TOKEN_KEY);
    return token ? new HttpHeaders({ Authorization: `Bearer ${token}` }) : new HttpHeaders();
  }

  private handleError(error: HttpErrorResponse): Observable<never> {
    let message = 'REST API request failed.';
    if (error.status === 0) {
      message = 'Spring Boot API unreachable at http://localhost:8082. Showing sample data or start backend.';
    } else if (error.status === 401) {
      message = 'Unauthorized (401). Sign in using the sidebar or top login form.';
    } else if (error.error?.message) {
      message = error.error.message;
    } else {
      message = `HTTP ${error.status}: ${error.statusText || 'Error'}`;
    }
    return throwError(() => new Error(message));
  }
}
