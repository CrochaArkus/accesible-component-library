import { ElementRef } from '@angular/core';
import { KeyboardNavDirective } from './arrow-nav';

describe('KeyboardNavDirective', () => {
  it('should create an instance', () => {
    const mockElementRef = new ElementRef(document.createElement('div'));
    const directive = new KeyboardNavDirective(mockElementRef);
    expect(directive).toBeTruthy();
  });
});
