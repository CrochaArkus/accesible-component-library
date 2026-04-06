import {
  Component,
  EventEmitter,
  Output,
  HostListener,
  ElementRef,
  ViewChild,
  AfterViewInit
} from '@angular/core';

import { DatePipe } from '@angular/common';

@Component({
  selector: 'ui-datepicker',
  standalone: true,
  templateUrl: './datepicker.html',
  styleUrls: ['./datepicker.scss'],
  imports: [DatePipe]
})
export class DatepickerComponent implements AfterViewInit {
  @Output() dateChange = new EventEmitter<Date>();

  currentDate = new Date();
  selectedDate: Date | null = null;
  focusedDate: Date = new Date();

  weeks: Date[][] = [];

  @ViewChild('grid', { static: true }) gridRef!: ElementRef<HTMLDivElement>;

  ngAfterViewInit() {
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
    const map: Record<string, number> = {
      ArrowUp: -7,
      ArrowDown: 7,
      ArrowLeft: -1,
      ArrowRight: 1
    };

    if (map[event.key] !== undefined) {
      event.preventDefault();
      this.focusedDate = new Date(
        this.focusedDate.getFullYear(),
        this.focusedDate.getMonth(),
        this.focusedDate.getDate() + map[event.key]
      );
    }

    if (event.key === 'Enter' || event.key === ' ') {
      this.selectDate(this.focusedDate);
    }
  }
}