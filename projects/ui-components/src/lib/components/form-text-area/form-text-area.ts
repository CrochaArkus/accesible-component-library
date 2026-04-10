import { Component, forwardRef, Input } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

let nextId = 0;

@Component({
  selector: 'ui-textarea',
  standalone: true,
  imports: [],
  templateUrl: './form-text-area.html',
  styleUrl: './form-text-area.scss',
  providers: [{
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => FormTextArea),
    multi: true
  }]
})
export class FormTextArea implements ControlValueAccessor {

  @Input() label = '';
  @Input() placeholder = '';
  @Input() hint = '';
  @Input() invalid = false;
  @Input() errorMessage = '';
  @Input() required = false;
  @Input() rows = 4;
  @Input() maxlength: number | null = null;
  @Input() resize: 'none' | 'vertical' | 'both' = 'vertical';

  id = `ui-textarea-${nextId++}`;
  hintId = `${this.id}-hint`;
  errorId = `${this.id}-error`;

  value = '';
  disabled = false;

  onChange = (_value: string) => { };
  onTouched = () => { };

  get remaining(): number | null {
    return this.maxlength !== null ? this.maxlength - this.value.length : null;
  }

  getDescribedBy(): string | null {
    const ids: string[] = [];
    if (this.hint && !this.invalid) ids.push(this.hintId);
    if (this.invalid && this.errorMessage) ids.push(this.errorId);
    if (this.maxlength !== null) ids.push(`${this.id}-count`);
    return ids.length ? ids.join(' ') : null;
  }

  writeValue(value: string) {
    this.value = value || '';
  }

  registerOnChange(fn: (_v: string) => void) {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void) {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean) {
    this.disabled = isDisabled;
  }

  updateValue(event: Event) {
    const value = (event.target as HTMLTextAreaElement).value;
    this.value = value;
    this.onChange(value);
  }
}
