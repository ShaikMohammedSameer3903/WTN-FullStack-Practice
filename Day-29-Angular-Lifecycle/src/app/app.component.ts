import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { LifecycleDemoComponent } from './components/lifecycle-demo/lifecycle-demo.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, LifecycleDemoComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  showLifecycleComponent = true;
  selectedDepartment = 'ALL';
  cohortNote = 'Wipro TalentNext 2026';
  departments = ['ALL', 'CSE', 'ECE', 'IT'];
  parentLogs: string[] = [];

  toggleComponent(): void {
    this.showLifecycleComponent = !this.showLifecycleComponent;
  }

  onLifecycleNotice(message: string): void {
    this.parentLogs = [message, ...this.parentLogs];
  }
}
