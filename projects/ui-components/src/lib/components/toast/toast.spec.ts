import { ComponentFixture, TestBed } from '@angular/core/testing';
import axe from 'axe-core';

import { ToastComponent } from './toast';

describe('Toast', () => {
  let component: ToastComponent;
  let fixture: ComponentFixture<ToastComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ToastComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ToastComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have no accessibility violations when visible', async () => {
    fixture.componentRef.setInput('message', 'File saved successfully');
    fixture.componentRef.setInput('type', 'success');
    fixture.componentRef.setInput('duration', 0);
    fixture.componentRef.setInput('visible', true);
    fixture.detectChanges();
    const results = await axe.run(fixture.nativeElement);
    expect(results.violations).toHaveLength(0);
  });
});
