import { Component, ElementRef, HostListener, Input, Output, EventEmitter, ViewChild } from '@angular/core';

@Component({
  selector: 'ui-dropdown',
  standalone: true,
  templateUrl: './dropdown.html',
  styleUrls: ['./dropdown.scss']
})
export class DropdownComponent {

  @Input() options: string[] = [];
  @Output() selectedChange = new EventEmitter<string>();

  open = false;
  selected: string | null = null;
  activeIndex = 0;

  readonly buttonId = `dropdown-btn-${Math.random().toString(36).slice(2)}`;
  readonly listId = `dropdown-list-${Math.random().toString(36).slice(2)}`;

  @ViewChild('btn') btnRef!: ElementRef<HTMLButtonElement>;
  @ViewChild('list') listRef!: ElementRef<HTMLUListElement>;

  constructor(private host: ElementRef) { }

  optionId(index: number): string {
    return `${this.listId}-opt-${index}`;
  }

  get activeDescendant(): string | null {
    return this.open ? this.optionId(this.activeIndex) : null;
  }

  toggle() {
    if (this.open) { this.close(); } else { this.openDropdown(); }
  }

  openDropdown() {
    this.activeIndex = this.selected
      ? Math.max(this.options.indexOf(this.selected), 0)
      : 0;
    this.open = true;
    setTimeout(() => this.listRef?.nativeElement.focus());
  }

  close() {
    this.open = false;
    setTimeout(() => this.btnRef?.nativeElement.focus());
  }

  select(option: string, index: number) {
    this.selected = option;
    this.activeIndex = index;
    this.selectedChange.emit(option);
    this.close();
  }

  @HostListener('keydown', ['$event'])
  handleKeydown(event: KeyboardEvent) {
    if (!this.open) {
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        this.openDropdown();
      }
      return;
    }

    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        this.activeIndex = Math.min(this.activeIndex + 1, this.options.length - 1);
        break;
      case 'ArrowUp':
        event.preventDefault();
        this.activeIndex = Math.max(this.activeIndex - 1, 0);
        break;
      case 'Home':
        event.preventDefault();
        this.activeIndex = 0;
        break;
      case 'End':
        event.preventDefault();
        this.activeIndex = this.options.length - 1;
        break;
      case 'Enter':
      case ' ':
        event.preventDefault();
        this.select(this.options[this.activeIndex], this.activeIndex);
        break;
      case 'Escape':
      case 'Tab':
        this.close();
        break;
    }
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    if (!this.host.nativeElement.contains(event.target)) {
      this.open = false;
    }
  }
}
