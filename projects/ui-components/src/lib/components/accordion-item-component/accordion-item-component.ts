import { Component, ElementRef, HostListener, Input, Optional, ViewChild } from '@angular/core';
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
  @ViewChild('btn') btn!: ElementRef;
  @HostListener('keydown', ['$event'])
  onKeydown(event: KeyboardEvent) {
    if (!this.accordion) return;
    if (event.target !== this.btn.nativeElement) return;

    const items = this.accordion.items.toArray();
    const index = items.indexOf(this);

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      items[index + 1]?.focus();
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault();
      items[index - 1]?.focus();
    }

    if (event.key === 'Home') {
      event.preventDefault();
      items[0]?.focus();
    }

    if (event.key === 'End') {
      event.preventDefault();
      items[items.length - 1]?.focus();
    }
  }

  handleClick() {
    if (this.accordion) {
      const index = this.accordion.items.toArray().indexOf(this);
      this.accordion.openIndex(index);
    } else {
      this.active = !this.active;
    }
  }

  focus() {
    this.btn.nativeElement.focus();
  }
}
