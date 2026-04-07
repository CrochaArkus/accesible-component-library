import type { Meta, StoryObj } from '@storybook/angular';
import { DropdownComponent } from '../../projects/ui-components/src/lib/components/dropdown/dropdown';

const meta: Meta<DropdownComponent> = {
  title: 'Components/dropdown',
  component: DropdownComponent,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
A select-like dropdown that implements the [WAI-ARIA Listbox Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/listbox/). Emits \`selectedChange\` when the user picks an option.

## Basic Usage

\`\`\`html
<ui-dropdown
  [options]="['Option 1', 'Option 2', 'Option 3']"
  (selectedChange)="onSelect($event)">
</ui-dropdown>
\`\`\`

---

## Accessibility

### ARIA Attributes

| Attribute | Element | Value / Condition | Description |
|---|---|---|---|
| \`aria-haspopup="listbox"\` | Trigger \`<button>\` | Always | Tells screen readers that activating this button opens a listbox popup, not a menu or dialog. |
| \`aria-expanded="true\|false"\` | Trigger \`<button>\` | Reflects \`open\` state | Announces whether the listbox is currently visible. |
| \`aria-controls="[listId]"\` | Trigger \`<button>\` | Always | Points to the \`id\` of the owned \`<ul role="listbox">\`, making the relationship explicit to AT. |
| \`role="listbox"\` | \`<ul>\` | Always | Identifies the list as a listbox widget. |
| \`aria-labelledby="[buttonId]"\` | \`<ul>\` | Always | Names the listbox after the trigger button, so VoiceOver/NVDA announce *"Select… listbox"*. |
| \`aria-activedescendant="[optionId]"\` | \`<ul>\` | When open | Points to the \`id\` of the currently highlighted option. Screen readers announce the active option as the user presses Arrow keys — without moving DOM focus off the listbox. Set to \`null\` when closed. |
| \`role="option"\` | Each \`<li>\` | Always | Identifies each list item as a selectable option within the listbox. |
| \`aria-selected="true\|false"\` | Each \`<li>\` | \`selected === option\` | Marks the currently selected option. All other options carry \`aria-selected="false"\`. |

> **Collapsed state visibility**: The listbox uses \`[hidden]\` (not \`*ngIf\`) so that the DOM nodes and ARIA ID relationships remain available when the list is closed. Screen readers correctly skip \`hidden\` content.

---

### Keyboard Navigation

Follows the [WAI-ARIA Listbox Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/listbox/).

**When the dropdown is closed (focus on trigger button)**

| Key | Action |
|---|---|
| **Enter** / **Space** | Open the listbox and move focus to it (native \`<button>\` behaviour). |
| **ArrowDown** / **ArrowUp** | Open the listbox immediately. |

**When the listbox is open (focus on \`<ul>\`)**

| Key | Action |
|---|---|
| **ArrowDown** | Move the active option to the next item. Stops at the last option. |
| **ArrowUp** | Move the active option to the previous item. Stops at the first option. |
| **Home** | Move the active option to the first item in the list. |
| **End** | Move the active option to the last item in the list. |
| **Enter** / **Space** | Select the currently active option, close the listbox, return focus to the trigger. |
| **Escape** | Close the listbox without selecting, return focus to the trigger. |
| **Tab** | Close the listbox and move focus to the next focusable element on the page. |

**Outside click**: Clicking anywhere outside the component closes the listbox (handled via \`@HostListener('document:click')\`).

---

### Focus Management

- **Open**: \`openDropdown()\` moves focus to the \`<ul>\` via \`setTimeout(() => listRef.focus())\` after Angular renders the list. The \`<ul>\` has \`tabindex="-1"\` so it can receive programmatic focus without entering the natural tab order.
- **Close / Select / Escape / Tab**: \`close()\` returns focus to the trigger \`<button>\` via \`setTimeout(() => btnRef.focus())\`, ensuring users never lose their position on the page.
- **Active option tracking**: \`aria-activedescendant\` communicates the highlighted option to screen readers without moving DOM focus, keeping the listbox element focused for keyboard handling.
- **Focus indicator** on the trigger button:
  \`\`\`
  outline: 2px solid #005fcc;
  outline-offset: 2px;
  \`\`\`
  Applied via \`:focus-visible\` only (suppressed for pointer interactions).

---

### Screen Reader Compatibility

- The trigger is a native \`<button type="button">\`, announced as *"Select… button, collapsed, has popup listbox"* (NVDA/JAWS) when closed and *"expanded"* when open.
- Arrow key navigation announces each option via \`aria-activedescendant\` — for example: *"Option 2"* — without focus leaving the listbox.
- The currently selected option has \`aria-selected="true"\`, announced as *"Option 1, selected"* in most screen readers.
- \`aria-labelledby\` gives the listbox an accessible name derived from the button label, satisfying [WCAG 1.3.1](https://www.w3.org/TR/WCAG21/#info-and-relationships).

---

### Color Contrast

| Element | Foreground | Background | Ratio | WCAG Criterion |
|---|---|---|---|---|
| Trigger button text | \`#111111\` | \`#ffffff\` | **18.1 : 1** | AA text (4.5 : 1 min) ✓ |
| Trigger button border \`#767676\` | \`#767676\` | \`#ffffff\` | **4.54 : 1** | Non-text contrast (3 : 1 min) ✓ |
| Option text (default) | \`#111111\` | \`#ffffff\` | **18.1 : 1** | AA text ✓ |
| Option text (hover / selected) | \`#111111\` | \`#e8f0fe\` | **15.6 : 1** | AA text ✓ |
| Active option text | \`#ffffff\` | \`#005fcc\` | **5.97 : 1** | AA text ✓ |
| Focus outline \`#005fcc\` | \`#005fcc\` | \`#ffffff\` | **5.97 : 1** | Focus indicator (3 : 1 min) ✓ |
`,
      },
    },
  },
};

export default meta;

type Story = StoryObj<DropdownComponent>;

export const Default: Story = {
  args: {
    options: ['Option 1', 'Option 2', 'Option 3'],
  },
};
