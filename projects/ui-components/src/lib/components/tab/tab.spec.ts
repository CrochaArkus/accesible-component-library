import { ComponentFixture, TestBed } from '@angular/core/testing';
import axe from 'axe-core';

import { TabComponent } from './tab';

describe('Tab', () => {
  let component: TabComponent;
  let fixture: ComponentFixture<TabComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TabComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TabComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have no accessibility violations', async () => {
    // TabComponent is always used inside TabsComponent which assigns tabButtonId
    // automatically. Here we set it to a dummy value; the panel is [hidden] by
    // default (active = false) so axe skips its content entirely.
    fixture.componentRef.setInput('tabButtonId', 'mock-tab-btn');
    fixture.detectChanges();
    const results = await axe.run(fixture.nativeElement);
    expect(results.violations).toHaveLength(0);
  });
});
