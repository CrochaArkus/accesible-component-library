import { ComponentFixture, TestBed } from '@angular/core/testing';
import axe from 'axe-core';

import { RadioComponent } from './form-radio';

describe('FormRadio', () => {
  let component: RadioComponent;
  let fixture: ComponentFixture<RadioComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RadioComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(RadioComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have no accessibility violations', async () => {
    fixture.componentRef.setInput('legend', 'Delivery method');
    fixture.componentRef.setInput('options', [
      { label: 'Standard', value: 'standard' },
      { label: 'Express', value: 'express' },
    ]);
    fixture.detectChanges();
    const results = await axe.run(fixture.nativeElement);
    expect(results.violations).toHaveLength(0);
  });
});
