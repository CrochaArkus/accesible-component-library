import { AfterContentInit, Component, ContentChildren, Input, QueryList } from '@angular/core';
import { AccordionItemComponent } from '../accordion-item-component/accordion-item-component';

@Component({
  selector: 'ui-accordion',
  standalone: true,
  template: `<div class='accordion'><ng-content></ng-content></div>`,
  styleUrl: './accordion.scss'
})
export class AccordionComponent implements AfterContentInit {

  @ContentChildren(AccordionItemComponent)
  items!: QueryList<AccordionItemComponent>;

  ngAfterContentInit() {
    this.items.forEach(item => item.active = false);
  }

  openIndex(index: number) {
    this.items.forEach((item, i) => {
      item.active = i === index ? !item.active : false;
    });
  }
}