import { AfterViewInit, Component, OnInit, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatCardModule } from '@angular/material/card';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { finalize } from 'rxjs';
import { Student, StudentPayload } from './models/student.model';
import { StudentCrudService } from './services/student-crud.service';
import { StudentDialogComponent } from './components/student-dialog/student-dialog.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    FormsModule,
    MatToolbarModule,
    MatSidenavModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule,
    MatCardModule,
    MatSnackBarModule
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit, AfterViewInit {
  displayedColumns: string[] = ['studentId', 'studentName', 'department', 'email', 'marks', 'actions'];
  dataSource = new MatTableDataSource<Student>([]);

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  sidenavOpened = true;
  activeNav: 'dashboard' | 'students' = 'students';
  searchFilter = '';
  isLoading = false;
  apiWarning = '';

  // Backend login helper
  username = 'admin';
  password = '';

  private readonly fallbackStudents: Student[] = [
    { studentId: 1, studentName: 'Aarav Sharma', department: 'CSE', email: 'aarav.sharma@wipro.edu', marks: 92 },
    { studentId: 2, studentName: 'Priya Nair', department: 'ECE', email: 'priya.nair@wipro.edu', marks: 88 },
    { studentId: 3, studentName: 'Rohan Verma', department: 'IT', email: 'rohan.verma@wipro.edu', marks: 79 },
    { studentId: 4, studentName: 'Sneha Reddy', department: 'CSE', email: 'sneha.reddy@wipro.edu', marks: 95 },
    { studentId: 5, studentName: 'Vikram Iyer', department: 'MECH', email: 'vikram.iyer@wipro.edu', marks: 84 },
    { studentId: 6, studentName: 'Ananya Gupta', department: 'EEE', email: 'ananya.gupta@wipro.edu', marks: 91 }
  ];

  constructor(
    public studentService: StudentCrudService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadStudents();
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  get totalStudents(): number {
    return this.dataSource.data.length;
  }

  get averageMarks(): string {
    if (this.dataSource.data.length === 0) return '0.0';
    const sum = this.dataSource.data.reduce((acc, s) => acc + s.marks, 0);
    return (sum / this.dataSource.data.length).toFixed(1);
  }

  get topScore(): number {
    if (this.dataSource.data.length === 0) return 0;
    return Math.max(...this.dataSource.data.map((s) => s.marks));
  }

  applyFilter(value: string): void {
    this.searchFilter = value;
    this.dataSource.filter = value.trim().toLowerCase();
    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  loadStudents(): void {
    this.isLoading = true;
    this.apiWarning = '';

    this.studentService
      .getStudents()
      .pipe(finalize(() => (this.isLoading = false)))
      .subscribe({
        next: (students) => {
          this.dataSource.data = students;
        },
        error: (err: Error) => {
          this.apiWarning = `${err.message} Displaying local preview records.`;
          if (this.dataSource.data.length === 0) {
            this.dataSource.data = [...this.fallbackStudents];
          }
        }
      });
  }

  signIn(): void {
    this.studentService.login(this.username, this.password).subscribe({
      next: (res) => {
        this.snackBar.open(`Signed in as ${res.username}`, 'Close', { duration: 3000 });
        this.loadStudents();
      },
      error: (err: Error) => {
        this.snackBar.open(err.message, 'Close', { duration: 4000 });
      }
    });
  }

  signOut(): void {
    this.studentService.clearToken();
    this.snackBar.open('JWT token cleared.', 'Close', { duration: 2500 });
  }

  openCreateDialog(): void {
    const dialogRef = this.dialog.open(StudentDialogComponent, {
      width: '440px',
      data: { mode: 'create' }
    });

    dialogRef.afterClosed().subscribe((payload?: StudentPayload) => {
      if (!payload) return;
      this.studentService.createStudent(payload).subscribe({
        next: (created) => {
          this.dataSource.data = [...this.dataSource.data, created];
          this.snackBar.open(`Created student #${created.studentId}`, 'Close', { duration: 3000 });
        },
        error: (err: Error) => {
          // Local preview fallback when offline
          const nextId =
            this.dataSource.data.reduce((max, s) => Math.max(max, s.studentId), 0) + 1;
          this.dataSource.data = [...this.dataSource.data, { studentId: nextId, ...payload }];
          this.snackBar.open(`Added locally (${err.message})`, 'Close', { duration: 4000 });
        }
      });
    });
  }

  openEditDialog(student: Student): void {
    const dialogRef = this.dialog.open(StudentDialogComponent, {
      width: '440px',
      data: { mode: 'edit', student }
    });

    dialogRef.afterClosed().subscribe((payload?: StudentPayload) => {
      if (!payload) return;
      this.studentService.updateStudent(student.studentId, payload).subscribe({
        next: (updated) => {
          this.dataSource.data = this.dataSource.data.map((s) =>
            s.studentId === student.studentId ? updated : s
          );
          this.snackBar.open(`Updated student #${updated.studentId}`, 'Close', { duration: 3000 });
        },
        error: (err: Error) => {
          this.dataSource.data = this.dataSource.data.map((s) =>
            s.studentId === student.studentId ? { ...s, ...payload } : s
          );
          this.snackBar.open(`Updated locally (${err.message})`, 'Close', { duration: 4000 });
        }
      });
    });
  }

  deleteStudent(student: Student): void {
    this.studentService.deleteStudent(student.studentId).subscribe({
      next: () => {
        this.dataSource.data = this.dataSource.data.filter(
          (s) => s.studentId !== student.studentId
        );
        this.snackBar.open(`Deleted ${student.studentName}`, 'Close', { duration: 3000 });
      },
      error: (err: Error) => {
        this.dataSource.data = this.dataSource.data.filter(
          (s) => s.studentId !== student.studentId
        );
        this.snackBar.open(`Removed locally (${err.message})`, 'Close', { duration: 4000 });
      }
    });
  }
}
