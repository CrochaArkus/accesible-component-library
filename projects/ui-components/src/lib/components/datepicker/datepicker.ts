import { Component } from '@angular/core';

@Component({
  selector: 'ui-datepicker',
  standalone: true,
  templateUrl: './datepicker.html',
  styleUrls: ['./datepicker.scss']
})
export class DatepickerComponent {

  current = new Date();
  selected: Date | null = null;

  get days() {
    const days = [];
    const year = this.current.getFullYear();
    const month = this.current.getMonth();

    const total = new Date(year, month + 1, 0).getDate();

    for (let i = 1; i <= total; i++) {
      days.push(new Date(year, month, i));
    }

    return days;

  }

  select(day: Date) {
    this.selected = day;
  }
}
