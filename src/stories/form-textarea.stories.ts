import type { Meta, StoryObj } from '@storybook/angular';
import { FormTextArea } from '../../projects/ui-components/src/lib/components/form-text-area/form-text-area';

const meta: Meta<FormTextArea> = {
    title: 'Components/FormTextArea',
    component: FormTextArea,
    tags: ['autodocs'],
    parameters: {
        docs: {
            description: {
                component: `
A multi-line text input component that implements \`ControlValueAccessor\` for use with Angular Reactive Forms and Template-driven forms. Wraps a native \`<textarea>\` with proper labelling, hint text, optional character count, validation state, and accessible error messaging.

## Basic Usage

\`\`\`html
<!-- Simple textarea -->
<ui-textarea label="Description" [(ngModel)]="description"></ui-textarea>

<!-- With hint text and row count -->
<ui-textarea
  label="Bio"
  hint="Tell us a little about yourself."
  [rows]="6"
  [(ngModel)]="bio">
</ui-textarea>

<!-- With character limit -->
<ui-textarea
  label="Summary"
  [maxlength]="200"
  [(ngModel)]="summary">
</ui-textarea>

<!-- Required with validation error -->
<ui-textarea
  label="Feedback"
  [required]="true"
  [invalid]="hasError"
  errorMessage="Feedback is required."
  [(ngModel)]="feedback">
</ui-textarea>
\`\`\`

---

## Accessibility

### ARIA Attributes

| Attribute | Element | Condition | Description |
|---|---|---|---|
| \`aria-required="true"\` | \`<textarea>\` | \`[required]="true"\` | Communicates the required constraint to assistive technologies alongside the native \`required\` attribute. |
| \`aria-invalid="true"\` | \`<textarea>\` | \`[invalid]="true"\` | Signals an invalid state. Omitted (\`null\`) when valid. Triggers the red-border validation style. |
| \`aria-describedby="[id…]"\` | \`<textarea>\` | hint, error, or maxlength present | Associates supplementary text with the textarea. Computed by \`getDescribedBy()\`: references \`hintId\` (hint), \`errorId\` (error), and \`[id]-count\` (character counter) when applicable. |
| \`aria-live="polite"\` | Character count \`<span>\` | \`[maxlength]\` set | Announces the remaining character count to screen readers as the user types, without interrupting ongoing speech. |
| \`aria-atomic="true"\` | Character count \`<span>\` | \`[maxlength]\` set | Ensures the entire count string is read as a unit on each update (prevents partial announcements). |
| \`role="alert"\` | Error \`<small>\` | \`invalid && errorMessage\` | Immediately announces the error message when it appears without requiring user to re-focus the textarea. |

The textarea is associated with its label via a matching \`[id]\` / \`[for]\` pair, satisfying [WCAG 1.3.1 Info and Relationships](https://www.w3.org/TR/WCAG21/#info-and-relationships).

---

### Keyboard Navigation

The component renders a native \`<textarea>\` — no custom keyboard handling is needed.

| Key | Action |
|---|---|
| **Tab** | Move focus to the textarea. Disabled textareas are removed from the tab order by the browser. |
| **Any character key** | Type into the textarea and fire the \`onChange\` callback. Native browser behaviour. |
| **Enter** | Insert a newline. Native textarea behaviour. |

---

### Focus Management

- Focus indicator via \`:focus-visible\` only (suppressed for pointer interactions):
  \`\`\`
  outline: 2px solid #005fcc;
  outline-offset: 2px;
  border-color: #005fcc;
  \`\`\`
- Disabled textareas use \`background: #f5f5f5\` and \`cursor: not-allowed\`.

---

### Screen Reader Compatibility

- Accessible name from \`<label>\` linked via \`for\`/\`id\`.
- \`aria-required\`: NVDA announces *"Description, required, multi-line edit"*.
- \`aria-invalid="true"\`: announces *"invalid entry"* on focus.
- Character count via \`aria-live="polite"\` is announced as the user pauses typing, e.g. *"150 characters remaining"*.
                `,
            },
        },
    },
    argTypes: {
        resize: {
            control: { type: 'select' },
            options: ['none', 'vertical', 'both'],
        },
    },
};

export default meta;
type Story = StoryObj<FormTextArea>;

export const Default: Story = {
    args: {
        label: 'Description',
        placeholder: 'Enter a description…',
        rows: 4,
    },
};

export const WithHint: Story = {
    args: {
        label: 'Bio',
        hint: 'Tell us a little about yourself.',
        rows: 5,
    },
};

export const WithCharacterLimit: Story = {
    args: {
        label: 'Summary',
        maxlength: 200,
        rows: 4,
    },
};

export const Required: Story = {
    args: {
        label: 'Feedback',
        required: true,
        rows: 4,
    },
};

export const Invalid: Story = {
    args: {
        label: 'Feedback',
        required: true,
        invalid: true,
        errorMessage: 'This field is required.',
        rows: 4,
    },
};

export const Disabled: Story = {
    args: {
        label: 'Notes',
        value: 'This content cannot be edited.',
        disabled: true,
        rows: 4,
    },
};

export const ResizeNone: Story = {
    args: {
        label: 'Fixed height',
        rows: 4,
        resize: 'none',
    },
};

