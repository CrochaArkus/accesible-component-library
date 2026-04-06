import { Component, Input } from '@angular/core';

@Component({
  selector: 'lib-skip-nav',
  imports: [],
  templateUrl: './skip-nav.html',
  styleUrl: './skip-nav.scss',
})
export class SkipNav {
  @Input() option = { title: 'Skip to main content', url: '#main-content' };
}
