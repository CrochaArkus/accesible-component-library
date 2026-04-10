import { Component, forwardRef, Input } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

let nextId = 0;

@Component({
  selector: 'ui-radio-group',
  standalone: true,
  templateUrl: './form-radio.html',
  styleUrls: ['./form-radio.scss'],
  providers: [{
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => RadioComponent),
    multi: true
  }]
})
export class RadioComponent implements ControlValueAccessor {

  @Input() options: { label: string; value: string }[] = [];
  @Input() legend = '';
  @Input() name = `ui-radio-${nextId++}`;
  @Input() required = false;
  @Input() invalid = false;
  @Input() errorMessage = '';

  readonly errorId = `ui-radio-error-${nextId}`;

  value: string | null = null;
  disabled = false;

  onChange = (_value: string) => { };
  onTouched = () => { };

  writeValue(value: string) {
    this.value = value;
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

  select(option: string) {
    this.value = option;
    this.onChange(option);
  }
}
