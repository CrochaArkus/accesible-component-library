import type { Meta, StoryObj } from '@storybook/angular';
import { InputComponent } from '../../projects/ui-components/src/lib/components/form-input/form-input';

const meta: Meta<InputComponent> = {
    title: 'Components/FormInput',
    component: InputComponent,
    tags: ['autodocs'],
    parameters: {
        docs: {
            description: {
                component: `
A text input component that implements \`ControlValueAccessor\` for use with Angular Reactive Forms and Template-driven forms. Wraps a native \`<input>\` with proper labelling, hint text, validation state, and accessible error messaging.

## Basic Usage

\`\`\`html
<!-- Simple text input -->
<ui-input label="Full name" [(ngModel)]="name"></ui-input>

<!-- With hint text -->
<ui-input label="Email" type="email" hint="We'll never share your email." [(ngModel)]="email"></ui-input>

<!-- Required with validation error -->
<ui-input
  label="Username"
  [required]="true"
  [invalid]="hasError"
  errorMessage="Username is required."
  [(ngModel)]="username">
</ui-input>
\`\`\`

---

## Accessibility

### ARIA Attributes

| Attribute | Element | Condition | Description |
|---|---|---|---|
| \`aria-required="true"\` | \`<input>\` | \`[required]="true"\` | Communicates the required constraint to assistive technologies. The native \`required\` attribute is also set simultaneously. |
| \`aria-invalid="true"\` | \`<input>\` | \`[invalid]="true"\` | Signals an invalid state. Omitted (\`null\`) when valid to prevent unnecessary verbosity. Triggers the \`[aria-invalid="true"]\` red-border style. |
| \`aria-describedby="[id…]"\` | \`<input>\` | hint or error present | Associates supplementary text with the input. The value is computed by \`getDescribedBy()\`: points to \`hintId\` when hint is shown, \`errorId\` when the field is invalid. Both IDs are included if both are present. Omitted (\`null\`) when neither applies. |
| \`role="alert"\` | Error \`<small>\` | \`invalid && errorMessage\` | Causes screen readers to announce the error message immediately when it appears, without requiring the user to re-focus the input. |

The input is associated with its label via a matching \`[id]\` / \`[for]\` pair (both use the same generated \`id\`), satisfying [WCAG 1.3.1 Info and Relationships](https://www.w3.org/TR/WCAG21/#info-and-relationships).

---

### Keyboard Navigation

The component renders a native \`<input>\` — no custom keyboard handling is needed.

| Key | Action |
|---|---|
| **Tab** | Move focus to the input. Disabled inputs are removed from the tab order by the browser. |
| **Any character key** | Type into the input and fire the \`onChange\` callback. Native browser behaviour. |

Supported \`type\` values: \`text\` (default), \`email\`, \`password\`, \`number\`, \`tel\`, \`url\`, \`search\`. Each unlocks the appropriate virtual keyboard on mobile and hints browser autofill.

---

### Focus Management

- Focus indicator is provided via \`:focus-visible\` only (suppressed for pointer interactions):
  \`\`\`
  outline: 2px solid #005fcc;
  outline-offset: 2px;
  border-color: #005fcc;
  \`\`\`
- The border colour also changes to \`#005fcc\` on focus, providing a second cue that satisfies [WCAG 2.4.11 Focus Appearance (AA)](https://www.w3.org/TR/WCAG22/#focus-appearance).
- Disabled inputs use \`background: #f5f5f5\` and \`cursor: not-allowed\` as additional visual cues.

---

### Screen Reader Compatibility

- The accessible name comes from the \`<label>\` linked via \`for\`/\`id\`. Clicking the label moves focus to the input, enlarging the interactive target area.
- \`[required]\` + \`aria-required\`: NVDA announces *"Name, required, edit text"*; VoiceOver announces *"Name, required"*.
- \`aria-invalid="true"\`: NVDA/JAWS announce *"invalid entry"* when the field is focused in an error state.
- \`role="alert"\` on the error \`<small>\`: announces the error immediately on appearance, even if focus stays on the input.
- \`aria-describedby\` re-reads the hint or error when the user re-focuses the input, providing contextual help at any point.
- The decorative required asterisk \` * \` is hidden from screen readers via \`aria-hidden="true"\` to avoid double-announcing the required state.

---

### Color Contrast

| Element | Foreground | Background | Ratio | WCAG Criterion |
|---|---|---|---|---|
| Label text | \`#111111\` | \`#ffffff\` | **18.1 : 1** | AA text (4.5 : 1 min) ✓ |
| Input text | \`#111111\` | \`#ffffff\` | **18.1 : 1** | AA text ✓ |
| Input border (default) | \`#767676\` | \`#ffffff\` | **4.54 : 1** | Non-text contrast (3 : 1 min) ✓ |
| Input border (invalid) | \`#cc0000\` | \`#ffffff\` | **5.9 : 1** | Non-text contrast ✓ |
| Input border (focus) | \`#005fcc\` | \`#ffffff\` | **5.97 : 1** | Focus indicator (3 : 1 min) ✓ |
| Hint text | \`#595959\` | \`#ffffff\` | **7.0 : 1** | AA text ✓ |
| Error / required mark | \`#cc0000\` | \`#ffffff\` | **5.9 : 1** | AA text ✓ |
| Disabled text | \`#767676\` | \`#f5f5f5\` | **4.1 : 1** | Exempt — disabled controls excluded from contrast requirements (WCAG 1.4.3 exception) |
`,
            },
        },
    },
};

export default meta;

type Story = StoryObj<InputComponent>;

export const Default: Story = {
    args: {
        label: 'Full name',
    },
};

export const WithHint: Story = {
    args: {
        label: 'Email address',
        type: 'email',
        hint: "We'll never share your email with anyone.",
    },
    parameters: {
        docs: {
            description: {
                story: '`aria-describedby` points to the hint element so screen readers re-read it whenever the input is focused.',
            },
        },
    },
};

export const Required: Story = {
    args: {
        label: 'Username',
        required: true,
    },
    parameters: {
        docs: {
            description: {
                story: 'Both the native `required` attribute and `aria-required="true"` are set. The visual asterisk carries `aria-hidden="true"` to avoid redundant SR announcements.',
            },
        },
    },
};

export const Invalid: Story = {
    args: {
        label: 'Username',
        required: true,
        invalid: true,
        errorMessage: 'Username is required.',
    },
    parameters: {
        docs: {
            description: {
                story: '`aria-invalid="true"` is set on the input. `role="alert"` on the error message triggers immediate SR announcement. `aria-describedby` links the error so it is re-read on re-focus.',
            },
        },
    },
};

export const Disabled: Story = {
    args: {
        label: 'Disabled field',
        disabled: true,
    },
    parameters: {
        docs: {
            description: {
                story: 'Disabled state is passed via `setDisabledState()` from the forms API or directly via `[disabled]`. Removes the input from the tab order. Contrast exemption applies per WCAG 1.4.3.',
            },
        },
    },
};


