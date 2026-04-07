import {
  Component,
  ElementRef,
  EventEmitter,
  Output,
  ViewChild,
  Input,
  OnChanges,
  SimpleChanges
} from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'ui-modal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './modal.html',
  styleUrls: ['./modal.scss']
})
export class ModalComponent implements OnChanges {

  @Input() open = false;
  @Input() title = 'Modal Title';
  @Output() closed = new EventEmitter<void>();

  readonly titleId = `modal-title-${Math.random().toString(36).slice(2)}`;
  readonly bodyId = `modal-body-${Math.random().toString(36).slice(2)}`;

  @ViewChild('modal') modalRef!: ElementRef<HTMLDivElement>;
  @ViewChild('closeBtn') closeBtnRef!: ElementRef<HTMLButtonElement>;

  private previouslyFocusedElement: HTMLElement | null = null;

  ngOnChanges(changes: SimpleChanges) {
    if (changes['open']?.currentValue) {
      this.previouslyFocusedElement = document.activeElement as HTMLElement;
      setTimeout(() => this.focusFirstElement());
    }
  }

  close() {
    this.open = false;
    this.closed.emit();
    setTimeout(() => this.previouslyFocusedElement?.focus());
  }

  handleKeydown(event: KeyboardEvent) {
    if (event.key === 'Escape') {
      this.close();
    }

    if (event.key === 'Tab') {
      this.trapFocus(event);
    }
  }

  private getFocusableElements(): HTMLElement[] {
    if (!this.modalRef) return [];
    return Array.from(
      this.modalRef.nativeElement.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      )
    );
  }

  private focusFirstElement() {
    const elements = this.getFocusableElements();
    if (elements.length) {
      elements[0].focus();
    }
  }

  private trapFocus(event: KeyboardEvent) {
    const elements = this.getFocusableElements();
    if (!elements.length) return;

    const first = elements[0];
    const last = elements[elements.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }
}

