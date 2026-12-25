import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Observable, catchError, throwError } from 'rxjs';
import { StudentRegistrationPayload, StudentResponse } from '../models/student.model';

@Injectable({
  providedIn: 'root'
})
export class StudentRegistrationService {
  private readonly apiUrl = 'http://localhost:8082/api/students';

  constructor(private http: HttpClient) {}

  registerStudent(payload: StudentRegistrationPayload, jwtToken?: string): Observable<StudentResponse> {
    const headers = jwtToken?.trim()
      ? new HttpHeaders({ Authorization: `Bearer ${jwtToken.trim()}` })
      : undefined;

    return this.http
      .post<StudentResponse>(this.apiUrl, payload, { headers })
      .pipe(catchError(this.handleError));
  }

  private handleError(error: HttpErrorResponse): Observable<never> {
    let message = 'Failed to submit student registration.';
    if (error.status === 0) {
      message = 'Spring Boot backend is unreachable at http://localhost:8082.';
    } else if (error.status === 401) {
      message = 'Unauthorized (401). Provide a valid JWT Bearer token from Day-01 login.';
    } else if (error.error?.message) {
      message = error.error.message;
    } else {
      message = `HTTP ${error.status}: ${error.statusText || 'Submission failed'}`;
    }
    return throwError(() => new Error(message));
  }
}
