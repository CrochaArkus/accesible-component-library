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

  readonly tabsId = `tabs-${Math.random().toString(36).slice(2)}`;

  ngAfterContentInit() {
    this.tabs.forEach((tab, i) => {
      tab.tabButtonId = `${this.tabsId}-tab-${i}`;
      tab.panelId = `${this.tabsId}-panel-${i}`;
    });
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