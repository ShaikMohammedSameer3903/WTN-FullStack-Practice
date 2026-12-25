import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Student } from '../../models/student.model';

@Component({
  selector: 'app-student-card',
  standalone: true,
  templateUrl: './student-card.component.html',
  styleUrl: './student-card.component.css'
})
export class StudentCardComponent {
  @Input({ required: true }) student!: Student;
  @Input() isSelected = false;

  @Output() selectStudent = new EventEmitter<Student>();
  @Output() awardBonus = new EventEmitter<number>();

  onSelect(): void {
    this.selectStudent.emit(this.student);
  }

  onAwardBonus(): void {
    this.awardBonus.emit(this.student.studentId);
  }
}
