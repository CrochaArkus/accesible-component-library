import { Component, Input, Output, EventEmitter, OnChanges, HostListener } from '@angular/core';

@Component({
  selector: 'ui-toast',
  standalone: true,
  templateUrl: './toast.html',
  styleUrls: ['./toast.scss']
})
export class ToastComponent implements OnChanges {

  @Input() message = '';
  @Input() visible = false;
  @Input() duration = 3000;
  @Input() type: 'info' | 'success' | 'warning' | 'error' = 'info';

  @Output() visibleChange = new EventEmitter<boolean>();

  private timer: ReturnType<typeof setTimeout> | null = null;

  ngOnChanges() {
    if (this.visible) {
      if (this.timer) clearTimeout(this.timer);
      if (this.duration > 0) {
        this.timer = setTimeout(() => this.dismiss(), this.duration);
      }
    }
  }

  dismiss() {
    this.visible = false;
    this.visibleChange.emit(false);
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
  }

  @HostListener('document:keydown.escape')
  onEscape() {
    if (this.visible) this.dismiss();
  }
}