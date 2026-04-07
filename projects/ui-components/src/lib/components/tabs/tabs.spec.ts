import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import axe from 'axe-core';

import { TabsComponent } from './tabs';
import { TabComponent } from '../tab/tab';

// Host component used to project real tabs into TabsComponent so the
// tablist has the required child role="tab" elements for the axe test.
@Component({
  standalone: true,
  imports: [TabsComponent, TabComponent],
  template: `
    <ui-tabs>
      <ui-tab label="First tab">Content 1</ui-tab>
      <ui-tab label="Second tab">Content 2</ui-tab>
    </ui-tabs>
  `
})
class TabsHostComponent { }

describe('Tabs', () => {
  let component: TabsComponent;
  let fixture: ComponentFixture<TabsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TabsComponent, TabsHostComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TabsComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have no accessibility violations', async () => {
    const hostFixture = TestBed.createComponent(TabsHostComponent);
    hostFixture.detectChanges();
    await hostFixture.whenStable();
    const results = await axe.run(hostFixture.nativeElement);
    expect(results.violations).toHaveLength(0);
  });
});
