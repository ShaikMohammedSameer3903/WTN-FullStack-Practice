import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Student } from '../../models/student.model';

@Component({
  selector: 'app-child',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './child.component.html',
  styleUrl: './child.component.css'
})
export class ChildComponent {
  @Input() parentAnnouncement = '';
  @Input() selectedStudent: Student | null = null;

  @Output() notifyParent = new EventEmitter<string>();

  replyMessage = '';

  sendReply(): void {
    const trimmed = this.replyMessage.trim();
    if (!trimmed) return;
    this.notifyParent.emit(trimmed);
    this.replyMessage = '';
  }
}
