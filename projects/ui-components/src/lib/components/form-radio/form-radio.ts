import { Component, forwardRef, Input } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

let nextId = 0;

@Component({
  selector: 'ui-radio-group',
  templateUrl: './form-radio.html',
  styleUrls: ['./form-radio.scss'],
  providers: [{
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => RadioComponent),
    multi: true
  }]
})
export class RadioComponent implements ControlValueAccessor {

  @Input() options: string[] = [];
  @Input() name = `ui-radio-${nextId++}`;

  value: string | null = null;

  onChange = (v: any) => { };
  onTouched = () => { };

  writeValue(value: string) {
    this.value = value;
  }

  registerOnChange(fn: any) {
    this.onChange = fn;
  }

  registerOnTouched(fn: any) {
    this.onTouched = fn;
  }

  select(option: string) {
    this.value = option;
    this.onChange(option);
  }
}
