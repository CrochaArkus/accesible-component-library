import {
  Component,
  EventEmitter,
  Output,
  HostListener,
  ElementRef,
  ViewChild,
  OnInit
} from '@angular/core';

import { DatePipe } from '@angular/common';

@Component({
  selector: 'ui-datepicker',
  standalone: true,
  templateUrl: './datepicker.html',
  styleUrls: ['./datepicker.scss'],
  imports: [DatePipe]
})
export class DatepickerComponent implements OnInit {
  @Output() dateChange = new EventEmitter<Date>();

  currentDate = new Date();
  selectedDate: Date | null = null;
  focusedDate: Date = new Date();

  weeks: Date[][] = [];

  readonly weekDays = [
    { short: 'S', full: 'Sunday' },
    { short: 'M', full: 'Monday' },
    { short: 'T', full: 'Tuesday' },
    { short: 'W', full: 'Wednesday' },
    { short: 'T', full: 'Thursday' },
    { short: 'F', full: 'Friday' },
    { short: 'S', full: 'Saturday' },
  ];

  @ViewChild('grid', { static: true }) gridRef!: ElementRef<HTMLDivElement>;

  ngOnInit() {
    this.generateCalendar();
  }

  generateCalendar() {
    const start = new Date(
      this.currentDate.getFullYear(),
      this.currentDate.getMonth(),
      1
    );

    const end = new Date(
      this.currentDate.getFullYear(),
      this.currentDate.getMonth() + 1,
      0
    );

    const startDay = start.getDay();
    const daysInMonth = end.getDate();

    const dates: Date[] = [];

    for (let i = 0; i < startDay; i++) {
      dates.push(new Date(start.getFullYear(), start.getMonth(), i - startDay + 1));
    }

    for (let i = 1; i <= daysInMonth; i++) {
      dates.push(new Date(start.getFullYear(), start.getMonth(), i));
    }

    this.weeks = [];
    for (let i = 0; i < dates.length; i += 7) {
      this.weeks.push(dates.slice(i, i + 7));
    }
  }

  selectDate(date: Date) {
    this.selectedDate = date;
    this.focusedDate = date;
    this.dateChange.emit(date);
  }

  isSameDay(a: Date, b: Date) {
    return (
      a.getDate() === b.getDate() &&
      a.getMonth() === b.getMonth() &&
      a.getFullYear() === b.getFullYear()
    );
  }

  isToday(date: Date) {
    const today = new Date();
    return this.isSameDay(date, today);
  }

  getDateLabel(date: Date): string {
    return date.toLocaleDateString('en', {
      weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
    });
  }

  focusActiveDay() {
    const btn = this.gridRef.nativeElement.querySelector<HTMLButtonElement>('button[tabindex="0"]');
    btn?.focus();
  }

  prevMonth() {
    this.currentDate = new Date(
      this.currentDate.getFullYear(),
      this.currentDate.getMonth() - 1,
      1
    );
    this.generateCalendar();
  }

  nextMonth() {
    this.currentDate = new Date(
      this.currentDate.getFullYear(),
      this.currentDate.getMonth() + 1,
      1
    );
    this.generateCalendar();
  }

  @HostListener('keydown', ['$event'])
  handleKeydown(event: KeyboardEvent) {
    const dayDelta: Record<string, number> = {
      ArrowUp: -7,
      ArrowDown: 7,
      ArrowLeft: -1,
      ArrowRight: 1
    };

    if (dayDelta[event.key] !== undefined) {
      event.preventDefault();
      const prev = this.focusedDate;
      this.focusedDate = new Date(
        this.focusedDate.getFullYear(),
        this.focusedDate.getMonth(),
        this.focusedDate.getDate() + dayDelta[event.key]
      );
      if (
        this.focusedDate.getMonth() !== prev.getMonth() ||
        this.focusedDate.getFullYear() !== prev.getFullYear()
      ) {
        this.currentDate = new Date(this.focusedDate.getFullYear(), this.focusedDate.getMonth(), 1);
        this.generateCalendar();
      }
      setTimeout(() => this.focusActiveDay());
    }

    if (event.key === 'PageUp') {
      event.preventDefault();
      const target = new Date(
        this.focusedDate.getFullYear(),
        this.focusedDate.getMonth() - 1,
        this.focusedDate.getDate()
      );
      // clamp to last day of target month if needed
      this.focusedDate = new Date(
        target.getMonth() !== this.focusedDate.getMonth() - 1
          ? new Date(this.focusedDate.getFullYear(), this.focusedDate.getMonth(), 0)
          : target
      );
      this.currentDate = new Date(this.focusedDate.getFullYear(), this.focusedDate.getMonth(), 1);
      this.generateCalendar();
      setTimeout(() => this.focusActiveDay());
    }

    if (event.key === 'PageDown') {
      event.preventDefault();
      const target = new Date(
        this.focusedDate.getFullYear(),
        this.focusedDate.getMonth() + 1,
        this.focusedDate.getDate()
      );
      // clamp to last day of target month if needed
      this.focusedDate = new Date(
        target.getMonth() !== this.focusedDate.getMonth() + 1
          ? new Date(this.focusedDate.getFullYear(), this.focusedDate.getMonth() + 2, 0)
          : target
      );
      this.currentDate = new Date(this.focusedDate.getFullYear(), this.focusedDate.getMonth(), 1);
      this.generateCalendar();
      setTimeout(() => this.focusActiveDay());
    }

    if (event.key === 'Home') {
      event.preventDefault();
      const dayOfWeek = this.focusedDate.getDay();
      this.focusedDate = new Date(
        this.focusedDate.getFullYear(),
        this.focusedDate.getMonth(),
        this.focusedDate.getDate() - dayOfWeek
      );
      setTimeout(() => this.focusActiveDay());
    }

    if (event.key === 'End') {
      event.preventDefault();
      const dayOfWeek = this.focusedDate.getDay();
      this.focusedDate = new Date(
        this.focusedDate.getFullYear(),
        this.focusedDate.getMonth(),
        this.focusedDate.getDate() + (6 - dayOfWeek)
      );
      setTimeout(() => this.focusActiveDay());
    }

    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.selectDate(this.focusedDate);
    }
  }
}