import { Component, Input } from '@angular/core';

@Component({
  selector: 'ui-tabs',
  standalone: true,
  templateUrl: './tabs.html',
  styleUrls: ['./tabs.scss']
})
export class TabsComponent {

  @Input() tabs: { label: string; content: string }[] = [];

  active = 0;

  select(i: number) {
    this.active = i;
  }
}
