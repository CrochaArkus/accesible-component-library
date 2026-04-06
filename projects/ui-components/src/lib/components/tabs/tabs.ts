import { Component, ContentChildren, QueryList, AfterContentInit, Input } from '@angular/core';
import { TabComponent } from '../tab/tab';
import { KeyboardNavDirective } from '../../directives/arrow-nav';

@Component({
  selector: 'ui-tabs',
  standalone: true,
  templateUrl: './tabs.html',
  imports: [KeyboardNavDirective]
})
export class TabsComponent implements AfterContentInit {
  @ContentChildren(TabComponent) tabs!: QueryList<TabComponent>;

  @Input() activeIndex = 0;
  ngAfterContentInit() {
    if (this.tabs.length) {
      this.select(this.activeIndex);
    }
  }

  select(index: number) {
    this.activeIndex = index;

    this.tabs.forEach((tab, i) => {
      tab.active = i === index;
    });
  }
}