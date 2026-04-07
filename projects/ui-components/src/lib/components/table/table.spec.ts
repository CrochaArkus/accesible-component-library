import { ComponentFixture, TestBed } from '@angular/core/testing';
import axe from 'axe-core';

import { TableComponent } from './table';

describe('Table', () => {
  let component: TableComponent;
  let fixture: ComponentFixture<TableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TableComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TableComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have no accessibility violations', async () => {
    fixture.componentRef.setInput('caption', 'Employee directory');
    fixture.componentRef.setInput('columns', [
      { key: 'name', label: 'Name' },
      { key: 'role', label: 'Role' },
    ]);
    fixture.componentRef.setInput('data', [
      { name: 'Alice', role: 'Engineer' },
      { name: 'Bob', role: 'Designer' },
    ]);
    fixture.detectChanges();
    const results = await axe.run(fixture.nativeElement);
    expect(results.violations).toHaveLength(0);
  });
});
