import { ComponentFixture, TestBed } from '@angular/core/testing';
import axe from 'axe-core';

import { AccordionComponent } from './accordion';

describe('Accordion', () => {
  let component: AccordionComponent;
  let fixture: ComponentFixture<AccordionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AccordionComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AccordionComponent);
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
