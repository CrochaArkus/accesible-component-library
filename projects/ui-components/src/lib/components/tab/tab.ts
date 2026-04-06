import { Component, Input } from '@angular/core';

@Component({
  selector: 'ui-tab',
  standalone: true,
  template: `
    @if (active) {
      <div class="tab-pane">
        <ng-content></ng-content>
      </div>
    }
  `
})
export class TabComponent {
  @Input() label = '';
  active = false;
}