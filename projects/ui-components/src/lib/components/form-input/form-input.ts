import { Component, forwardRef, Input } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

let nextId = 0;

@Component({
  selector: 'ui-input',
  standalone: true,
  templateUrl: './form-input.html',
  styleUrls: ['./form-input.scss'],
  providers: [{
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => InputComponent),
    multi: true
  }]
})
export class InputComponent implements ControlValueAccessor {

  @Input() label = '';
  @Input() placeholder = '';
  @Input() hint = '';
  @Input() invalid = false;
  @Input() errorMessage = '';
  @Input() required = false;
  @Input() type: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url' | 'search' = 'text';

  id = `ui-input-${nextId++}`;
  hintId = `${this.id}-hint`;
  errorId = `${this.id}-error`;

  value = '';
  disabled = false;

  onChange = (_value: string) => { };
  onTouched = () => { };

  getDescribedBy(): string | null {
    const ids: string[] = [];
    if (this.hint && !this.invalid) ids.push(this.hintId);
    if (this.invalid && this.errorMessage) ids.push(this.errorId);
    return ids.length ? ids.join(' ') : null;
  }

  writeValue(value: string) {
    this.value = value || '';
  }

  registerOnChange(fn: (value: string) => void) {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void) {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean) {
    this.disabled = isDisabled;
  }

  updateValue(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.value = value;
    this.onChange(value);
  }
}
