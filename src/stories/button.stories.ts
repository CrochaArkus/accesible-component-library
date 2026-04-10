import type { Meta, StoryObj } from '@storybook/angular';
import { Button } from '../../projects/ui-components/src/lib/components/button/button';

const meta: Meta<Button> = {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
A general-purpose button component that wraps a native \`<button>\` element with variant styling and accessibility attributes.

## Basic Usage

\`\`\`html
<ui-button label="Save" variant="primary" (click)="handleSave()"></ui-button>
<ui-button label="Cancel" variant="secondary" (click)="handleCancel()"></ui-button>

<!-- Icon-only button — always supply ariaLabel -->
<ui-button ariaLabel="Close dialog" variant="secondary"></ui-button>
\`\`\`

---

## Accessibility

### ARIA Attributes

| Attribute | Condition | Description |
|---|---|---|
| \`aria-disabled="true"\` | \`[disabled]="true"\` | Redundantly signals the disabled state to assistive technologies alongside the native \`disabled\` attribute. Omitted (\`null\`) when the button is enabled. |
| \`aria-label="…"\` | \`[ariaLabel]\` provided | Overrides the visible text label. Use for **icon-only buttons** where the visual content alone doesn't convey enough meaning for screen readers. Omitted (\`null\`) when \`label\` is set. |

> **Note on disabled buttons and focus:** The component applies the native \`disabled\` attribute, which removes the button from the tab order entirely. Keyboard users cannot discover it. If discoverability of disabled actions is important in your context (e.g., showing a tooltip on why an action is unavailable), use \`[attr.aria-disabled]="true"\` without the native \`disabled\` and prevent the click handler manually.

---

### Keyboard Navigation

The component renders a native \`<button>\` — no custom keyboard handling is needed.

| Key | Action |
|---|---|
| **Tab** | Move focus to the button. Disabled buttons (\`[disabled]="true"\`) are removed from the tab order by the browser. |
| **Enter** / **Space** | Activate the button and fire the \`(click)\` event. Native browser behaviour. |

---

### Focus Management

- Focus indicator is rendered via \`:focus-visible\` only (suppressed for pointer interactions).
- A **double-ring pattern** is used to ensure visibility on both light and dark/coloured backgrounds:
  \`\`\`
  box-shadow: 0 0 0 4px #ffffff, 0 0 0 6px #005fcc;
  outline: 2px solid #005fcc;
  outline-offset: 2px;
  \`\`\`
- The inner white ring (4 px) separates the focus ring from the button background regardless of its colour, satisfying [WCAG 2.4.11 Focus Appearance (AA)](https://www.w3.org/TR/WCAG22/#focus-appearance).

---

### Screen Reader Compatibility

- The element is a native \`<button type="button">\`, announced as *"button"* by all major screen readers without needing an explicit \`role\`.
- The accessible name comes from the visible \`label\` text content. For icon-only buttons, set \`[ariaLabel]\` to provide a name that is not visually rendered.
- \`aria-disabled\` is omitted (\`null\`) when the button is enabled, preventing unnecessary verbosity.

---

### Color Contrast

| Variant | Text color | Background | Contrast ratio | WCAG criterion |
|---|---|---|---|---|
| Primary | \`#ffffff\` | \`#005fcc\` | **5.97 : 1** | AA text (4.5 : 1 min) ✓ |
| Secondary | \`#111111\` | \`#e0e0e0\` | **14.4 : 1** | AA / AAA text ✓ |
| Focus outline \`#005fcc\` | \`#005fcc\` | \`#ffffff\` (white ring) | **5.97 : 1** | Focus indicator (3 : 1 min) ✓ |
| Disabled (primary) | \`#ffffff\` | \`#005fcc\` at 60% opacity | ~3.8 : 1 | Exempt — disabled controls are excluded from contrast requirements (WCAG 1.4.3 exception) |
`
      }
    }
  }
};

export default meta;

type Story = StoryObj<Button>;

export const Primary: Story = {
  args: {
    label: 'Primary Button',
    variant: 'primary',
  },
};

export const Secondary: Story = {
  args: {
    label: 'Secondary Button',
    variant: 'secondary',
  },
};

export const Disabled: Story = {
  args: {
    label: 'Disabled Button',
    disabled: true,
  },
};

export const IconOnly: Story = {
  args: {
    label: '',
    ariaLabel: 'Close dialog',
    variant: 'secondary',
  },
  parameters: {
    docs: {
      description: {
        story: 'When no visible label is present, provide `ariaLabel` so screen readers can announce the button\'s purpose. Without it the button would have no accessible name.',
      },
    },
  },
};
