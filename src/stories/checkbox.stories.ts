import type { Meta, StoryObj } from '@storybook/angular';
import { CheckboxComponent } from '../../projects/ui-components/src/lib/components/form-checkbox/form-checkbox';

const meta: Meta<CheckboxComponent> = {
    title: 'Components/FormCheckbox',
    component: CheckboxComponent,
    tags: ['autodocs'],
    parameters: {
        docs: {
            description: {
                component: `
A checkbox component that implements \`ControlValueAccessor\` for use with Angular Reactive Forms and Template-driven forms. Wraps a native \`<input type="checkbox">\` with proper labelling, validation state, and accessible error messaging.

## Basic Usage

\`\`\`html
<!-- Standalone -->
<ui-checkbox label="I agree to the terms" [(ngModel)]="agreed"></ui-checkbox>

<!-- Required with validation -->
<ui-checkbox
  label="Accept privacy policy"
  [required]="true"
  [invalid]="!agreed"
  errorMessage="You must accept the privacy policy to continue"
  [(ngModel)]="agreed">
</ui-checkbox>
\`\`\`

---

## Accessibility

### ARIA Attributes

| Attribute | Element | Condition | Description |
|---|---|---|---|
| \`aria-invalid="true"\` | \`<input>\` | \`[invalid]="true"\` | Signals an invalid state to assistive technologies. Omitted (\`null\`) when valid, preventing unnecessary verbosity. |
| \`aria-describedby="[errorId]"\` | \`<input>\` | \`invalid && errorMessage\` | Associates the input with its error message element so screen readers announce the error when the field is focused. Omitted when there is no error. |
| \`aria-hidden="true"\` | Required asterisk \`<span>\` | \`[required]="true"\` | Hides the decorative \` * \` from screen readers. The \`required\` attribute on the native input already communicates the required state. |
| \`role="alert"\` | Error \`<small>\` | \`invalid && errorMessage\` | Causes screen readers to announce the error message immediately when it appears in the DOM, without requiring the user to focus the field again. |

The input is associated with its label via a matching \`[id]\` / \`[for]\` pair (both use the same generated \`id\`), satisfying [WCAG 1.3.1 Info and Relationships](https://www.w3.org/TR/WCAG21/#info-and-relationships).

---

### Keyboard Navigation

The component renders a native \`<input type="checkbox">\` — no custom keyboard handling is required.

| Key | Action |
|---|---|
| **Tab** | Move focus to the checkbox. Disabled checkboxes are removed from the tab order by the browser. |
| **Space** | Toggle the checked state and fire the \`onChange\` callback. Native browser behaviour. |

---

### Focus Management

- Focus indicator is provided by the browser's native styles plus an explicit \`:focus-visible\` override:
  \`\`\`
  outline: 2px solid #005fcc;
  outline-offset: 2px;
  \`\`\`
- Applied only via \`:focus-visible\`, so the ring does not appear on mouse click (pointer interactions), only on keyboard focus.
- \`accent-color: #005fcc\` styles the native checkbox fill/check colour, providing a consistent brand-aligned visual without sacrificing native semantics.

---

### Screen Reader Compatibility

- The accessible name comes from the \`<label>\` element linked via \`for\`/\`id\`, not from an \`aria-label\`. Clicking the label also toggles the checkbox, enlarging the click target.
- \`[required]\` on the native input causes screen readers to announce *"required"* (e.g. NVDA: *"Name, checkbox, required"*). The visual \` * \` marker is hidden with \`aria-hidden="true"\` to avoid duplication.
- \`aria-invalid="true"\` triggers announcement such as *"invalid entry"* in NVDA/JAWS when the field is focused in an error state.
- \`role="alert"\` on the error message triggers an immediate announcement when the error appears, even if focus stays on the checkbox.
- \`aria-describedby\` links the error message as a description, so it is also re-read when the user re-focuses the input.
- The \`disabled\` state is communicated via the native \`disabled\` attribute. The wrapper receives \`opacity: 0.55\` and \`cursor: not-allowed\` as visual cues.

---

### Color Contrast

| Element | Foreground | Background | Ratio | WCAG Criterion |
|---|---|---|---|---|
| Label text | \`#1a1a1a\` | \`#ffffff\` | **~15.3 : 1** | AA text (4.5 : 1 min) ✓ |
| Error message | \`#c00000\` | \`#ffffff\` | **5.9 : 1** | AA text (4.5 : 1 min) ✓ |
| Required mark \` * \` | \`#c00000\` | \`#ffffff\` | **5.9 : 1** | AA text ✓ |
| Focus outline \`#005fcc\` | \`#005fcc\` | \`#ffffff\` | **5.97 : 1** | Focus indicator (3 : 1 min) ✓ |
| \`accent-color\` fill \`#005fcc\` | \`#005fcc\` | \`#ffffff\` | **5.97 : 1** | Non-text contrast (3 : 1 min) ✓ |
| Disabled wrapper | all colours at 55% opacity | — | — | Exempt — disabled controls excluded from contrast requirements (WCAG 1.4.3 exception) |
`,
            },
        },
    },
};

export default meta;

type Story = StoryObj<CheckboxComponent>;

export const Default: Story = {
    args: {
        label: 'I agree to the terms',
    },
};

export const Required: Story = {
    args: {
        label: 'Accept privacy policy',
        required: true,
    },
    parameters: {
        docs: {
            description: {
                story: 'Shows the required asterisk (hidden from screen readers via `aria-hidden`). The native `required` attribute communicates the constraint to assistive technologies.',
            },
        },
    },
};

export const Invalid: Story = {
    args: {
        label: 'Accept privacy policy',
        required: true,
        invalid: true,
        errorMessage: 'You must accept the privacy policy to continue.',
    },
    parameters: {
        docs: {
            description: {
                story: '`aria-invalid="true"` is set on the input and `role="alert"` on the error message, so screen readers announce the error immediately when it appears. `aria-describedby` re-reads the error when the input is re-focused.',
            },
        },
    },
};

export const Disabled: Story = {
    args: {
        label: 'Disabled option',
        disabled: true,
    },
    parameters: {
        docs: {
            description: {
                story: 'Disabled state is communicated via the native `disabled` attribute (removes from tab order). The wrapper receives `opacity: 0.55` and `cursor: not-allowed` as visual cues. Contrast exemption applies per WCAG 1.4.3.',
            },
        },
    },
};


