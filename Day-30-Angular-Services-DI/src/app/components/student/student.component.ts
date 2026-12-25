import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Student } from '../../models/student.model';
import { StudentService } from '../../services/student.service';

@Component({
  selector: 'app-student',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './student.component.html',
  styleUrl: './student.component.css'
})
export class StudentComponent implements OnInit {
  students: Student[] = [];
  inspectedStudent: Student | null = null;
  editingId: number | null = null;
  statusMessage = '';

  formModel = {
    studentName: '',
    department: 'CSE',
    email: '',
    marks: 80
  };

  departments = ['CSE', 'ECE', 'IT', 'MECH', 'EEE', 'CIVIL'];

  constructor(private studentService: StudentService) {}

  ngOnInit(): void {
    this.refreshStudents();
  }

  refreshStudents(): void {
    this.students = this.studentService.getStudents();
  }

  inspectStudent(id: number): void {
    const found = this.studentService.getStudentById(id);
    this.inspectedStudent = found ?? null;
    this.statusMessage = found
      ? `Fetched student #${found.studentId} (${found.studentName}) via getStudentById().`
      : `Student #${id} not found.`;
  }

  startEdit(student: Student): void {
    this.editingId = student.studentId;
    this.formModel = {
      studentName: student.studentName,
      department: student.department,
      email: student.email,
      marks: student.marks
    };
  }

  saveStudent(): void {
    if (!this.formModel.studentName.trim() || !this.formModel.email.trim()) {
      this.statusMessage = 'Please provide both Student Name and Email.';
      return;
    }

    if (this.editingId !== null) {
      const updated = this.studentService.updateStudent(this.editingId, { ...this.formModel });
      this.statusMessage = updated
        ? `Updated student #${updated.studentId} via updateStudent().`
        : 'Student not found for update.';
      if (this.inspectedStudent?.studentId === this.editingId && updated) {
        this.inspectedStudent = updated;
      }
      this.editingId = null;
    } else {
      const added = this.studentService.addStudent({ ...this.formModel });
      this.statusMessage = `Added student #${added.studentId} (${added.studentName}) via addStudent().`;
    }

    this.resetForm();
    this.refreshStudents();
  }

  deleteStudent(id: number): void {
    const removed = this.studentService.deleteStudent(id);
    if (removed) {
      this.statusMessage = `Deleted student #${id} via deleteStudent().`;
      if (this.inspectedStudent?.studentId === id) {
        this.inspectedStudent = null;
      }
      if (this.editingId === id) {
        this.editingId = null;
        this.resetForm();
      }
      this.refreshStudents();
    }
  }

  cancelEdit(): void {
    this.editingId = null;
    this.resetForm();
  }

  private resetForm(): void {
    this.formModel = {
      studentName: '',
      department: 'CSE',
      email: '',
      marks: 80
    };
  }
}
