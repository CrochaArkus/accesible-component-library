import { Directive, ElementRef, EventEmitter, HostListener, Input, Output } from '@angular/core';

@Directive({
  selector: '[uiKeyboardNav]',
  standalone: true
})
export class KeyboardNavDirective {

  @Input() currentIndex = 0;
  @Input() total = 0;
  @Input() onNavigate!: (index: number) => void;
  @Output() navigate = new EventEmitter<number>();

  constructor(private el: ElementRef<HTMLElement>) { }

  @HostListener('keydown', ['$event'])
  handleKeydown(event: KeyboardEvent) {
    const parent = this.el.nativeElement.parentElement;
    if (!parent) return;

    const items = Array.from(parent.querySelectorAll<HTMLElement>('[uiKeyboardNav]'));

    let nextIndex = this.currentIndex;

    if (event.key === 'ArrowRight') {
      nextIndex = (this.currentIndex + 1) % this.total;
    }

    if (event.key === 'ArrowLeft') {
      nextIndex = (this.currentIndex - 1 + this.total) % this.total;
    }

    if (event.key === 'Home') {
      nextIndex = 0;
    }

    if (event.key === 'End') {
      nextIndex = this.total - 1;
    }

    if (nextIndex !== this.currentIndex) {
      event.preventDefault();

      this.onNavigate(nextIndex);
      items[nextIndex]?.focus();
    }
  }
}