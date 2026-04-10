import type { Meta, StoryObj } from '@storybook/angular';
import { ModalComponent } from '../../projects/ui-components/src/lib/components/modal/modal';
import { moduleMetadata } from '@storybook/angular';
import { CommonModule } from '@angular/common';

const meta: Meta = {
    title: 'Components/Modal',
    component: ModalComponent,
    decorators: [
        moduleMetadata({
            imports: [CommonModule, ModalComponent],
        }),
    ],
    tags: ['autodocs'],
    parameters: {
        docs: {
            description: {
                component: `
A modal dialog that follows the [WAI-ARIA Dialog (Modal) Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/). Traps focus while open, restores it on close, and supports content projection via \`modal-body\` and \`modal-footer\` slots.

## Basic Usage

\`\`\`html
<button (click)="isOpen = true">Open Modal</button>

<ui-modal
  [open]="isOpen"
  (closed)="isOpen = false"
  title="Confirm action"
>
  <div modal-body>
    <p>Are you sure you want to delete this item?</p>
  </div>
  <div modal-footer>
    <button (click)="isOpen = false">Cancel</button>
    <button (click)="confirm()">Delete</button>
  </div>
</ui-modal>
\`\`\`

---

## Accessibility

### ARIA Attributes

| Attribute | Element | Value / Condition | Description |
|---|---|---|---|
| \`role="dialog"\` | \`.modal-content\` | Always | Identifies the element as a dialog widget. Placed on the visible content box — not the overlay — so AT users navigate within the correct boundary. |
| \`aria-modal="true"\` | \`.modal-content\` | Always | Signals to screen readers that content behind the dialog is inert. Prevents virtual-cursor browsing outside the modal in NVDA, JAWS, and VoiceOver. |
| \`aria-labelledby="[titleId]"\` | \`.modal-content\` | Always | Names the dialog after the visible \`<h2>\` title. Screen readers announce *"Example Modal, dialog"* when focus enters. The ID is unique per instance. |
| \`aria-describedby="[bodyId]"\` | \`.modal-content\` | Always | Associates the body region with the dialog so AT may summarise the body when the dialog opens. The ID is unique per instance. |
| \`aria-hidden="true"\` | Backdrop \`<div>\` | Always | Hides the decorative backdrop from the accessibility tree so AT does not announce it as interactive content. |
| \`aria-label="Close dialog"\` | Close \`<button>\` | Always | Names the \`×\` button for screen readers. Without it, AT would announce only the raw *"times"* character. |
| \`tabindex="-1"\` | \`.modal-content\` | Always | Allows programmatic focus on the container (fallback if no focusable children exist) without inserting it into the natural tab order. |

---

### Keyboard Navigation

Follows the [WAI-ARIA Dialog Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/).

| Key | Action |
|---|---|
| **Tab** | Move focus to the next focusable element inside the dialog. Wraps from the last element back to the first (focus trap). |
| **Shift + Tab** | Move focus to the previous focusable element. Wraps from the first element back to the last (focus trap). |
| **Escape** | Close the modal and restore focus to the element that triggered it. |

Clicking the backdrop also closes the modal. All interaction outside the dialog is blocked while it is open.

---

### Focus Management

- **Open**: \`ngOnChanges\` detects \`open → true\`, stores \`document.activeElement\` as \`previouslyFocusedElement\`, then calls \`focusFirstElement()\` via \`setTimeout\` to wait for Angular's render cycle.
- **First focusable element**: \`getFocusableElements()\` queries \`button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])\` and focuses the first match (typically the Close button).
- **Focus trap**: \`trapFocus()\` intercepts Tab and Shift+Tab at the boundaries, wrapping focus cyclically so it never escapes the dialog.
- **Close / Escape**: \`close()\` emits \`closed\` and calls \`previouslyFocusedElement?.focus()\` via \`setTimeout\`, fully restoring the user's position — satisfying [WCAG 2.4.3 Focus Order](https://www.w3.org/TR/WCAG21/#focus-order).
- **Focus indicator** (Close button, via \`:focus-visible\`):
  \`\`\`
  outline: 2px solid #005fcc;
  outline-offset: 2px;
  \`\`\`

---

### Screen Reader Compatibility

- Opening the dialog announces *"Example Modal, dialog"* via \`aria-labelledby\` in NVDA, JAWS, and VoiceOver.
- \`aria-modal="true"\` prevents virtual cursor from escaping to background content in NVDA browse mode and VoiceOver.
- The Close button has \`aria-label="Close dialog"\`, announced as *"Close dialog, button"*.
- The backdrop is \`aria-hidden="true"\`, preventing it from appearing as interactive content in the AT tree.
- Closing the modal returns focus to the previously focused element so the user's page position is fully restored.

---

### Color Contrast

| Element | Foreground | Background | Ratio | WCAG Criterion |
|---|---|---|---|---|
| Dialog title \`<h2>\` | \`#000000\` | \`#ffffff\` | **21 : 1** | AA text (4.5 : 1 min) ✓ |
| Body text | \`#000000\` | \`#ffffff\` | **21 : 1** | AA text ✓ |
| Close button \`×\` | \`#111111\` | \`#ffffff\` | **18.1 : 1** | AA text ✓ |
| Focus outline \`#005fcc\` | \`#005fcc\` | \`#ffffff\` | **5.97 : 1** | Focus indicator (3 : 1 min) ✓ |
| Backdrop | — | \`rgba(0,0,0,0.5)\` | — | Decorative only (\`aria-hidden\`) — no contrast requirement |
`
            }
        }
    }
};

export default meta;

type Story = StoryObj;

export const Default: Story = {
    args: {
        open: false,
    },
    render: () => ({
        props: {
            isOpen: false,
        },
        template: `
<button (click)="isOpen = true">Open Modal</button>

  <ui-modal
    [open]="isOpen"
    (closed)="isOpen = false"
    title="Example Modal"
  >
    <div modal-body>
        <p>Modal Content</p>
    </div>
    <div modal-footer>
        <button (click)="isOpen = false">Close</button>
    </div>
    <input placeholder="Focus test" />
  </ui-modal>
`,

    }),
};

