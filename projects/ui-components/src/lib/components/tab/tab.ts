import { Component, Input } from '@angular/core';

@Component({
  selector: 'ui-tab',
  standalone: true,
  template: `
    <div class="tab-pane"
      [id]="panelId"
      role="tabpanel"
      [attr.aria-labelledby]="tabButtonId"
      [attr.tabindex]="active ? 0 : -1"
      [hidden]="!active">
      <ng-content></ng-content>
    </div>
  `
})
export class TabComponent {
  @Input() label = '';
  @Input() tabButtonId = '';
  active = false;
  panelId = '';
}