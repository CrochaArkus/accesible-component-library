import { Component, Input } from '@angular/core';

@Component({
  selector: 'ui-accordion',
  standalone: true,
  templateUrl: './accordion.html',
  styleUrls: ['./accordion.scss']
})
export class AccordionComponent {

  @Input() items: { title: string; content: string }[] = [];

  openIndex: number | null = null;

  toggle(i: number) {
    this.openIndex = this.openIndex === i ? null : i;
  }
}
