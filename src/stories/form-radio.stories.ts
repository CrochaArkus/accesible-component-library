import type { Meta, StoryObj } from '@storybook/angular';
import { RadioComponent } from '../../projects/ui-components/src/lib/components/form-radio/form-radio';

const meta: Meta<RadioComponent> = {
    title: 'Components/FormRadio',
    component: RadioComponent,
    tags: ['autodocs'],
    parameters: {
        docs: {
            description: {
                component: `
A radio group component that implements \`ControlValueAccessor\` for use with Angular Reactive Forms and Template-driven forms. Uses a native \`<fieldset>\` + \`<legend>\` structure — the semantically correct pattern for grouping related radio inputs.

## Basic Usage

\`\`\`html
<!-- Simple group -->
<ui-radio-group
  legend="Preferred contact method"
  [options]="[{ label: 'Email', value: 'email' }, { label: 'Phone', value: 'phone' }]"
  [(ngModel)]="contact">
</ui-radio-group>

<!-- Required with validation error -->
<ui-radio-group
  legend="Choose a plan"
  [options]="plans"
  [required]="true"
  [invalid]="!selectedPlan"
  errorMessage="Please select a plan to continue."
  [(ngModel)]="selectedPlan">
</ui-radio-group>
\`\`\`

---

## Accessibility

### ARIA Attributes

| Attribute | Element | Condition | Description |
|---|---|---|---|
| \`aria-required="true"\` | \`<fieldset>\` | \`[required]="true"\` | Communicates the required constraint for the group to assistive technologies. Omitted (\`null\`) when not required. |
| \`aria-describedby="[errorId]"\` | \`<fieldset>\` | \`invalid && errorMessage\` | Associates the fieldset with its error message element so screen readers announce the error when any radio in the group is focused. Omitted when there is no error. |
| \`role="alert"\` | Error \`<small>\` | \`invalid && errorMessage\` | Causes screen readers to announce the error message immediately when it appears in the DOM, without requiring the user to re-focus a radio button. |

> **Why \`<fieldset>\` + \`<legend>\`?** This is the only native HTML pattern that groups radio buttons with a shared accessible name. Screen readers announce the legend text before each option — e.g. *"Choose a plan, Email, radio button, 1 of 2"* — which is exactly the context users need. A \`role="group"\` + \`aria-labelledby\` \`<div>\` is an acceptable ARIA alternative, but the native \`<fieldset>\` is more broadly supported.

The required asterisk \` * \` inside the legend carries \`aria-hidden="true"\` to avoid double-announcing the required state alongside \`aria-required\`.

Each radio input is associated with its label via a wrapping \`<label>\` element (implicit association), satisfying [WCAG 1.3.1 Info and Relationships](https://www.w3.org/TR/WCAG21/#info-and-relationships).

---

### Keyboard Navigation

All radio inputs share the same \`[name]\` attribute, enabling native browser radio-group behaviour.

| Key | Action |
|---|---|
| **Tab** | Move focus into the radio group (lands on the checked button, or the first button if none is checked). |
| **Tab** (again) | Move focus out of the entire group to the next focusable element on the page. |
| **ArrowDown** / **ArrowRight** | Move to the next radio button in the group, select it, and fire \`onChange\`. Wraps from last to first. |
| **ArrowUp** / **ArrowLeft** | Move to the previous radio button in the group, select it, and fire \`onChange\`. Wraps from first to last. |
| **Space** | Select the currently focused radio button if it is not already checked. |

> This is entirely native browser behaviour — no custom keyboard handling is required. All inputs in the group share the same \`[name]\` binding, which the browser uses to enforce single-selection and arrow-key navigation.

---

### Focus Management

- Focus indicator is provided via \`:focus-visible\` only (suppressed for pointer interactions):
  \`\`\`
  outline: 2px solid #005fcc;
  outline-offset: 2px;
  \`\`\`
- \`accent-color: #005fcc\` styles the native radio fill/selection dot with a brand-consistent colour without sacrificing native semantics.
- Disabled inputs use \`opacity: 0.55\` and \`cursor: not-allowed\` on both the \`<input>\` and the \`<span>\` label as visual cues.

---

### Screen Reader Compatibility

- \`<fieldset>\` + \`<legend>\` gives the group a shared accessible name. Screen readers prepend the legend to every option: *"Choose a plan — Email, radio button, not checked, 1 of 3"*.
- \`aria-required="true"\` on the \`<fieldset>\`: NVDA/JAWS announce the group as required.
- The decorative \` * \` in the legend carries \`aria-hidden="true"\` so it isn't read alongside \`aria-required\`.
- \`role="alert"\` on the error \`<small>\`: announces the error immediately on appearance, even if focus stays inside the group.
- \`aria-describedby\` on the \`<fieldset>\` re-reads the error when any radio in the group is focused.
- The \`disabled\` attribute on each \`<input>\` removes those options from the tab order and announces *"unavailable"* in JAWS / *"dimmed"* in VoiceOver.

---

### Color Contrast

| Element | Foreground | Background | Ratio | WCAG Criterion |
|---|---|---|---|---|
| Legend text | \`#111111\` | \`#ffffff\` | **18.1 : 1** | AA text (4.5 : 1 min) ✓ |
| Option label text | \`#111111\` | \`#ffffff\` | **18.1 : 1** | AA text ✓ |
| Error / required mark | \`#cc0000\` | \`#ffffff\` | **5.9 : 1** | AA text ✓ |
| \`accent-color\` fill \`#005fcc\` | \`#005fcc\` | \`#ffffff\` | **5.97 : 1** | Non-text contrast (3 : 1 min) ✓ |
| Focus outline \`#005fcc\` | \`#005fcc\` | \`#ffffff\` | **5.97 : 1** | Focus indicator (3 : 1 min) ✓ |
| Disabled wrapper | all colours at 55% opacity | — | — | Exempt — disabled controls excluded from contrast requirements (WCAG 1.4.3 exception) |
`,
            },
        },
    },
};

export default meta;

type Story = StoryObj<RadioComponent>;

export const Default: Story = {
    args: {
        legend: 'Preferred contact method',
        options: [
            { label: 'Option 1', value: 'option-1' },
            { label: 'Option 2', value: 'option-2' },
            { label: 'Option 3', value: 'option-3' },
        ],
    },
};

export const Required: Story = {
    args: {
        legend: 'Choose a plan',
        required: true,
        options: [
            { label: 'Free', value: 'free' },
            { label: 'Pro', value: 'pro' },
            { label: 'Enterprise', value: 'enterprise' },
        ],
    },
    parameters: {
        docs: {
            description: {
                story: '`aria-required="true"` is set on the `<fieldset>`. The visual asterisk in the legend carries `aria-hidden="true"` to avoid double-announcing the required state.',
            },
        },
    },
};

export const Invalid: Story = {
    args: {
        legend: 'Choose a plan',
        required: true,
        invalid: true,
        errorMessage: 'Please select a plan to continue.',
        options: [
            { label: 'Free', value: 'free' },
            { label: 'Pro', value: 'pro' },
            { label: 'Enterprise', value: 'enterprise' },
        ],
    },
    parameters: {
        docs: {
            description: {
                story: '`role="alert"` on the error message triggers immediate SR announcement when it appears. `aria-describedby` on the `<fieldset>` re-reads the error when any radio in the group is focused.',
            },
        },
    },
};

export const Disabled: Story = {
    args: {
        legend: 'Unavailable options',
        disabled: true,
        options: [
            { label: 'Option 1', value: 'option-1' },
            { label: 'Option 2', value: 'option-2' },
        ],
    },
    parameters: {
        docs: {
            description: {
                story: 'All inputs receive the native `disabled` attribute, removing them from the tab order and announcing them as unavailable. `opacity: 0.55` and `cursor: not-allowed` provide the visual cue. Contrast exemption applies per WCAG 1.4.3.',
            },
        },
    },
};

