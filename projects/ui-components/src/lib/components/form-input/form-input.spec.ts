import { ComponentFixture, TestBed } from '@angular/core/testing';
import axe from 'axe-core';

import { InputComponent } from './form-input';

describe('FormInput', () => {
  let component: InputComponent;
  let fixture: ComponentFixture<InputComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InputComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(InputComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have no accessibility violations', async () => {
    fixture.componentRef.setInput('label', 'Email address');
    fixture.detectChanges();
    const results = await axe.run(fixture.nativeElement);
    expect(results.violations).toHaveLength(0);
  });
});
