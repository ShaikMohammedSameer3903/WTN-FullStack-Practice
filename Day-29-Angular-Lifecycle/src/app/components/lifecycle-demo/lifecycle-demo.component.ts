import {
  AfterContentChecked,
  AfterContentInit,
  AfterViewChecked,
  AfterViewInit,
  Component,
  ContentChild,
  DoCheck,
  ElementRef,
  EventEmitter,
  Input,
  OnChanges,
  OnDestroy,
  OnInit,
  Output,
  SimpleChanges,
  ViewChild
} from '@angular/core';

export interface StudentRecord {
  studentId: number;
  studentName: string;
  department: string;
  marks: number;
}

@Component({
  selector: 'app-lifecycle-demo',
  standalone: true,
  templateUrl: './lifecycle-demo.component.html',
  styleUrl: './lifecycle-demo.component.css'
})
export class LifecycleDemoComponent
  implements
    OnChanges,
    OnInit,
    DoCheck,
    AfterContentInit,
    AfterContentChecked,
    AfterViewInit,
    AfterViewChecked,
    OnDestroy
{
  @Input() selectedDepartment = 'ALL';
  @Input() cohortNote = 'Cohort 2026';

  @Output() lifecycleNotice = new EventEmitter<string>();

  @ContentChild('projectedNote') projectedNoteRef?: ElementRef<HTMLElement>;
  @ViewChild('rosterHeading') rosterHeadingRef?: ElementRef<HTMLHeadingElement>;

  allRecords: StudentRecord[] = [];
  visibleRecords: StudentRecord[] = [];
  activeSeconds = 0;
  changeHistory: string[] = [];

  private timerId: ReturnType<typeof setInterval> | null = null;

  constructor() {
    console.log('[Constructor] LifecycleDemoComponent instance created');
  }

  // 1. Runs when @Input() properties are set or changed
  ngOnChanges(changes: SimpleChanges): void {
    console.log('[1. ngOnChanges] @Input() changed:', changes);

    if (changes['selectedDepartment']) {
      const prev = changes['selectedDepartment'].previousValue ?? 'none';
      const curr = changes['selectedDepartment'].currentValue;
      this.changeHistory = [
        `ngOnChanges: selectedDepartment (${prev} -> ${curr})`,
        ...this.changeHistory
      ];
      this.filterRecords();
    }

    if (changes['cohortNote']) {
      const curr = changes['cohortNote'].currentValue;
      this.changeHistory = [`ngOnChanges: cohortNote -> "${curr}"`, ...this.changeHistory];
    }
  }

  // 2. Runs once after initial ngOnChanges; ideal for loading records & starting subscriptions
  ngOnInit(): void {
    console.log('[2. ngOnInit] Loading initial student records and starting timer...');
    this.allRecords = [
      { studentId: 1, studentName: 'Aarav Sharma', department: 'CSE', marks: 92 },
      { studentId: 2, studentName: 'Priya Nair', department: 'ECE', marks: 88 },
      { studentId: 3, studentName: 'Rohan Verma', department: 'IT', marks: 79 },
      { studentId: 4, studentName: 'Sneha Reddy', department: 'CSE', marks: 95 }
    ];
    this.filterRecords();
    this.changeHistory = ['ngOnInit: Loaded 4 student records', ...this.changeHistory];

    this.timerId = setInterval(() => {
      this.activeSeconds += 1;
    }, 1000);
  }

  // 3. Runs during every Angular change detection cycle
  ngDoCheck(): void {
    console.log('[3. ngDoCheck] Custom change detection check executed');
  }

  // 4. Runs once after <ng-content> projected content is initialized
  ngAfterContentInit(): void {
    const projectedText = this.projectedNoteRef?.nativeElement.textContent?.trim() ?? '';
    console.log('[4. ngAfterContentInit] Projected content initialized:', projectedText);
  }

  // 5. Runs after every check of projected <ng-content>
  ngAfterContentChecked(): void {
    console.log('[5. ngAfterContentChecked] Projected content checked');
  }

  // 6. Runs once after the component view and child views are initialized
  ngAfterViewInit(): void {
    const headingText = this.rosterHeadingRef?.nativeElement.textContent?.trim() ?? '';
    console.log('[6. ngAfterViewInit] Component view ready:', headingText);
  }

  // 7. Runs after every check of the component view and child views
  ngAfterViewChecked(): void {
    console.log('[7. ngAfterViewChecked] Component view checked');
  }

  // 8. Runs right before the component is destroyed; cleanup timers/subscriptions
  ngOnDestroy(): void {
    if (this.timerId !== null) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
    console.log('[8. ngOnDestroy] Cleared interval timer and destroyed LifecycleDemoComponent');
    this.lifecycleNotice.emit('ngOnDestroy executed: cleared active interval timer.');
  }

  private filterRecords(): void {
    if (this.selectedDepartment === 'ALL') {
      this.visibleRecords = [...this.allRecords];
    } else {
      this.visibleRecords = this.allRecords.filter(
        (record) => record.department === this.selectedDepartment
      );
    }
  }
}
