import { ComponentFixture, TestBed } from '@angular/core/testing';
import axe from 'axe-core';

import { SkipNav } from './skip-nav';

describe('SkipNav', () => {
  let component: SkipNav;
  let fixture: ComponentFixture<SkipNav>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SkipNav],
    }).compileComponents();

    fixture = TestBed.createComponent(SkipNav);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have no accessibility violations', async () => {
    fixture.detectChanges();
    const results = await axe.run(fixture.nativeElement);
    expect(results.violations).toHaveLength(0);
  });
});
