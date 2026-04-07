import { ComponentFixture, TestBed } from '@angular/core/testing';
import axe from 'axe-core';

import { AccordionItemComponent } from './accordion-item-component';

describe('AccordionItemComponent', () => {
  let component: AccordionItemComponent;
  let fixture: ComponentFixture<AccordionItemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AccordionItemComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AccordionItemComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have no accessibility violations', async () => {
    fixture.componentRef.setInput('title', 'Section 1');
    fixture.detectChanges();
    const results = await axe.run(fixture.nativeElement);
    expect(results.violations).toHaveLength(0);
  });
});
