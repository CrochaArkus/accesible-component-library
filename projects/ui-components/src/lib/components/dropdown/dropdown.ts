import { Component, Input } from '@angular/core';

@Component({
  selector: 'ui-dropdown',
  standalone: true,
  templateUrl: './dropdown.html',
  styleUrls: ['./dropdown.scss']
})
export class DropdownComponent {

  @Input() options: string[] = [];

  open = false;
  selected: string | null = null;

  toggle() {
    this.open = !this.open;
  }

  select(option: string) {
    this.selected = option;
    this.open = false;
  }
}
