import { Component, Input, Optional } from '@angular/core';
import { AccordionComponent } from '../accordion/accordion';


@Component({
  selector: 'ui-accordion-item',
  imports: [],
  templateUrl: './accordion-item-component.html',
  styleUrl: './accordion-item-component.scss',
})
export class AccordionItemComponent {
  @Input() title = '';

  active = false;

  buttonId = `accordion-btn-${Math.random()}`;
  contentId = `accordion-content-${Math.random()}`;

  constructor(@Optional() private accordion: AccordionComponent) { }

  handleClick() {
    if (this.accordion) {
      const index = this.accordion.items.toArray().indexOf(this);
      this.accordion.openIndex(index);
    } else {
      this.active = !this.active;
    }
  }
}
