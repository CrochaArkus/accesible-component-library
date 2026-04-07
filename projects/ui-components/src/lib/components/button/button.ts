
import { Component, Input, HostBinding } from '@angular/core';

@Component({
  selector: 'ui-button',
  standalone: true,
  templateUrl: './button.html',
  styleUrls: ['./button.scss'],
})

export class Button {
  @Input() label = '';
  @Input() ariaLabel = '';
  @Input() disabled = false;
  @Input() variant: 'primary' | 'secondary' = 'primary';
  @Input() type: 'button' | 'submit' | 'reset' = 'button';

  @HostBinding('attr.data-variant') get variantAttr() {
    return this.variant;
  }
}