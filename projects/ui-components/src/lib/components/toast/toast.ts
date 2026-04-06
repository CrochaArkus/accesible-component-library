import { Component, Input, Output, EventEmitter, OnChanges } from '@angular/core';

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

  @Output() visibleChange = new EventEmitter<boolean>();

  ngOnChanges() {
    if (this.visible) {
      setTimeout(() => {
        this.visibleChange.emit(false);
      }, this.duration);
    }
  }
}