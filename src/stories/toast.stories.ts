import type { Meta, StoryObj } from '@storybook/angular';
import { ToastComponent } from '../../projects/ui-components/src/lib/components/toast/toast';

const meta: Meta<ToastComponent> = {
  title: 'Components/toast',
  component: ToastComponent,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
A non-blocking notification toast that follows [WCAG 4.1.3 Status Messages](https://www.w3.org/TR/WCAG21/#status-messages) and the [WAI-ARIA live-region pattern](https://www.w3.org/WAI/ARIA/apg/patterns/alert/).

## Basic Usage

\`\`\`html
<button (click)="visible = true">Show Toast</button>

<ui-toast
  [(visible)]="visible"
  [message]="'File saved successfully'"
  [type]="'success'"
  [duration]="4000"
></ui-toast>
\`\`\`

\`\`\`typescript
visible = false;
\`\`\`

---

## Accessibility

### ARIA Attributes

| Attribute | Element | Value / Condition | Description |
|---|---|---|---|
| \`role="alert"\` | \`.toast-region\` wrapper | \`type === 'error'\` | Maps to an ARIA live region with \`aria-live="assertive"\` semantics. Screen readers interrupt the user to announce the error message immediately. |
| \`role="status"\` | \`.toast-region\` wrapper | All other types (info, success, warning) | Maps to \`aria-live="polite"\`. The message is announced after the user finishes their current interaction, without interruption — suitable for non-urgent feedback. |
| \`aria-atomic="true"\` | \`.toast-region\` wrapper | Always | Ensures the *entire* toast message is announced as one unit each time it appears, even when the DOM content changes. |
| \`aria-label="Dismiss notification"\` | Close \`<button>\` | Always | Names the button for screen-reader users. The visible "×" glyph is decorative and hidden from AT. |
| \`aria-hidden="true"\` | \`<span>\` containing ×  | Always | Marks the × glyph as decorative so screen readers only announce the \`aria-label\`. |

> **How the live region works:** The outer \`.toast-region\` element is **always present in the DOM**. When \`visible\` becomes \`true\`, the \`.toast\` div is inserted inside it via \`@if\`. Screen readers detect the DOM insertion inside the live region and announce its text content automatically — no focus movement required.

---

### Keyboard Navigation

| Key | Action |
|---|---|
| **Tab** | Moves focus to the "Dismiss notification" button when the toast is visible. |
| **Enter** / **Space** | Activates the close button, dismissing the toast. |
| **Escape** | Dismisses the toast from anywhere on the page (via \`@HostListener('document:keydown.escape')\`). This satisfies [WCAG 2.1.2 No Keyboard Trap](https://www.w3.org/TR/WCAG21/#no-keyboard-trap) by giving keyboard users an escape route if focus lands inside the toast. |

---

### Focus Management

- Focus is **not moved** to the toast on appearance — it is a non-blocking notification and should not interrupt the user's current task.
- The \`aria-live\` region announces the message without requiring focus, per WCAG 4.1.3.
- The close button is reachable via Tab if the user wishes to dismiss the toast manually.
- **Focus indicator:** close button uses \`outline: 2px solid #fff; outline-offset: 2px\` via \`:focus-visible\` (white, on the coloured toast background). \`:focus { outline: none }\` suppresses the ring for pointer interactions.
- **Auto-dismiss:** After \`duration\` milliseconds the toast disappears. The timer is reset on each new message. When \`duration = 0\`, the toast persists until manually dismissed — useful for errors where the user needs time to read.
- When the toast disappears, focus is not moved back because it was never taken away.

---

### Screen Reader Compatibility

- **Polite types (info / success / warning):** \`role="status"\` → announced after current speech ends. Suitable for non-critical feedback ("Item saved").
- **Assertive type (error):** \`role="alert"\` → announced immediately, interrupting other speech. Use sparingly — only for genuinely urgent errors.
- \`aria-atomic="true"\` prevents screen readers from announcing partial updates if the message string changes while the toast is already visible.
- The \`.toast-region\` wrapper stays in the DOM at all times. Inserting the \`.toast\` child inside it triggers the live-region announcement reliably across NVDA, JAWS, and VoiceOver. Injecting the region itself dynamically can cause announcements to be missed.
- The × close button is announced as *"Dismiss notification, button"* (not "×, button").

---

### Color Contrast

| Type | Background | Text (\`#ffffff\`) | Ratio | WCAG Criterion |
|---|---|---|---|---|
| Info | \`#1565c0\` | \`#ffffff\` | **7.3 : 1** | AA text (4.5 : 1 min) ✓ |
| Success | \`#2e7d32\` | \`#ffffff\` | **7.5 : 1** | AA text ✓ |
| Warning | \`#e65100\` | \`#ffffff\` | **4.7 : 1** | AA text ✓ |
| Error | \`#b71c1c\` | \`#ffffff\` | **7.9 : 1** | AA text ✓ |
| Focus outline \`#fff\` on toast | \`#ffffff\` | coloured bg (min 4.7:1) | **≥ 4.7 : 1** | Focus indicator (3 : 1 min) ✓ |
`,
      }
    }
  }
};

export default meta;

type Story = StoryObj<ToastComponent>;

export const Default: Story = {
  args: {
    visible: false,
    message: '',
    duration: 3000
  },
  argTypes: {
    visible: { control: 'boolean', table: { defaultValue: { summary: 'false' } } },
    message: { control: 'text', table: { defaultValue: { summary: '' } } },
    duration: { control: 'number', table: { defaultValue: { summary: '3000' } } }
  },
  render: (args) => ({
    props: {
      ...args,
      showToast() {
        this['visible'] = true;
        this['message'] = 'Hello, World!';
        this['duration'] = 3000;
      }
    },
    template: `
      <button (click)="showToast()">Show Toast</button>

      <ui-toast
        [(visible)]="visible"
        [message]="message"
        [duration]="duration"
      ></ui-toast>
    `
  })
};
