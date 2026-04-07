import { ComponentFixture, TestBed } from '@angular/core/testing';
import axe from 'axe-core';

import { FormTextArea } from './form-text-area';

describe('FormTextArea', () => {
  let component: FormTextArea;
  let fixture: ComponentFixture<FormTextArea>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormTextArea],
    }).compileComponents();

    fixture = TestBed.createComponent(FormTextArea);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have no accessibility violations', async () => {
    fixture.componentRef.setInput('label', 'Description');
    fixture.detectChanges();
    const results = await axe.run(fixture.nativeElement);
    expect(results.violations).toHaveLength(0);
  });

  it('should have no accessibility violations when invalid', async () => {
    fixture.componentRef.setInput('label', 'Description');
    fixture.componentRef.setInput('invalid', true);
    fixture.componentRef.setInput('errorMessage', 'This field is required');
    fixture.detectChanges();
    const results = await axe.run(fixture.nativeElement);
    expect(results.violations).toHaveLength(0);
  });

  it('should have no accessibility violations with maxlength', async () => {
    fixture.componentRef.setInput('label', 'Bio');
    fixture.componentRef.setInput('maxlength', 200);
    fixture.detectChanges();
    const results = await axe.run(fixture.nativeElement);
    expect(results.violations).toHaveLength(0);
  });
});
