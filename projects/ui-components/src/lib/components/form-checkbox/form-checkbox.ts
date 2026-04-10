import { Component, forwardRef, Input } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

let nextId = 0;

@Component({
  selector: 'ui-checkbox',
  standalone: true,
  templateUrl: './form-checkbox.html',
  styleUrls: ['./form-checkbox.scss'],
  providers: [{
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => CheckboxComponent),
    multi: true
  }]
})
export class CheckboxComponent implements ControlValueAccessor {

  @Input() label = '';
  @Input() required = false;
  @Input() invalid = false;
  @Input() errorMessage = '';

  readonly id = `ui-checkbox-${nextId++}`;
  readonly errorId = `ui-checkbox-error-${nextId}`;

  checked = false;
  disabled = false;

  onChange = (_checked: boolean) => { };
  onTouched = () => { };

  writeValue(value: boolean) {
    this.checked = !!value;
  }

  registerOnChange(fn: (checked: boolean) => void) {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void) {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean) {
    this.disabled = isDisabled;
  }

  toggle(event: Event) {
    const checked = (event.target as HTMLInputElement).checked;
    this.checked = checked;
    this.onChange(checked);
  }
}

