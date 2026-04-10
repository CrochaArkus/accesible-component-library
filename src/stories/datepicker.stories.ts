import type { Meta, StoryObj } from '@storybook/angular';
import { DatepickerComponent } from '../../projects/ui-components/src/lib/components/datepicker/datepicker';

const meta: Meta<DatepickerComponent> = {
  title: 'Components/datepicker',
  component: DatepickerComponent,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
An inline calendar datepicker that implements the [WAI-ARIA Date Picker Dialog Pattern (grid)](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/examples/datepicker-dialog/). Emits a \`dateChange\` event when the user selects a date.

## Basic Usage

\`\`\`html
<ui-datepicker (dateChange)="onDateSelected($event)"></ui-datepicker>
\`\`\`

---

## Accessibility

### ARIA Attributes

| Attribute | Element | Value / Condition | Description |
|---|---|---|---|
| \`role="grid"\` | Calendar \`<div>\` | Always | Identifies the day matrix as an interactive grid widget. Required for the \`gridcell\` / \`columnheader\` / \`row\` role hierarchy. |
| \`aria-label="Calendar of [Month Year]"\` | Grid \`<div>\` | Dynamic | Names the grid with the currently displayed month. Re-computed each time the month changes. |
| \`role="row"\` | Each week \`<div>\` | Always | Marks a row in the grid (header row and each week row). |
| \`role="columnheader"\` | Day-name cells | Always | Identifies the Mon–Sun abbreviation headers as column headers. Each uses an \`<abbr>\` whose \`title\` is the full day name (e.g. *"Monday"*) for screen readers. |
| \`role="gridcell"\` | Each day cell \`<div>\` | Always | Identifies each individual day slot. Owns the interactive \`<button>\`. |
| \`aria-selected="true|false"\` | \`<div role="gridcell">\` | \`isSameDay(day, selectedDate)\` | Reflects the selected date within the grid. \`false\` when no date is selected or the cell is not the selected day. |
| \`aria-label="[Full date string]"\` | Day \`<button>\` | Always | Provides a verbose accessible name such as *"Wednesday, 5 April 2026"* via \`getDateLabel()\`, replacing the bare number. |
| \`aria-current="date"\` | Day \`<button>\` | \`isToday(day)\` | Identifies today's date to screen readers. Omitted (\`null\`) for all other days. |
| \`aria-live="polite"\` | Month/year heading \`<div>\` | Always | Announces the new month name automatically when the user navigates between months, without interrupting ongoing speech. |
| \`aria-atomic="true"\` | Month/year heading \`<div>\` | Always | Ensures the full *"Month Year"* string is read as a single unit instead of just the changed characters. |

---

### Keyboard Navigation

Follows the [WAI-ARIA Date Picker Grid Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/examples/datepicker-dialog/).

**Month navigation buttons** (\`◀\` / \`▶\`)

| Key | Action |
|---|---|
| **Tab** | Move focus to the Previous / Next month buttons and into the grid. |
| **Enter** / **Space** | Activate the focused navigation button (native \`<button>\` behaviour). |

**Within the calendar grid** (handled via \`@HostListener('keydown')\`)

| Key | Action |
|---|---|
| **ArrowRight** | Move focus one day forward. Navigates to the next month if crossing the month boundary. |
| **ArrowLeft** | Move focus one day backward. Navigates to the previous month if crossing boundary. |
| **ArrowDown** | Move focus one week forward (7 days). Navigates to a new month as needed. |
| **ArrowUp** | Move focus one week backward (7 days). Navigates to a new month as needed. |
| **PageDown** | Move focus to the same day in the next month. Clamps to the last day of the month if the target day doesn't exist (e.g. Jan 31 → Feb 28). |
| **PageUp** | Move focus to the same day in the previous month. Clamped to the last day of that month if needed. |
| **Home** | Move focus to the first day of the current week (Sunday). |
| **End** | Move focus to the last day of the current week (Saturday). |
| **Enter** / **Space** | Select the currently focused date and emit \`dateChange\`. |

> Only one day at a time has \`tabindex="0"\` (the \`focusedDate\`). All other day buttons use \`tabindex="-1"\`. This implements the **roving tabindex** pattern, so Tab moves through the calendar as a single stop rather than 28–31 individual stops.

---

### Focus Management

- **Roving tabindex**: \`tabindex="0"\` is set only on the day button matching \`focusedDate\`; all others have \`tabindex="-1"\`. When a key moves \`focusedDate\`, the component calls \`focusActiveDay()\` via \`setTimeout\` to ensure the DOM is updated before programmatic focus is applied.
- **Month change**: When arrow-key or Page navigation crosses a month boundary, \`generateCalendar()\` re-renders the grid and \`focusActiveDay()\` moves focus to the correct button in the new month.
- **Date selection**: Selecting a date via click or keyboard sets \`focusedDate\` to the selected date, keeping focus coherent.
- **Focus indicator** on \`<button>\` elements (both header and day):
  \`\`\`
  outline: 2px solid #1976d2;
  outline-offset: 2px;
  box-shadow: 0 0 0 4px #ffffff, 0 0 0 6px #1976d2;  /* double-ring on day buttons */
  \`\`\`
  Applied via \`:focus-visible\` only, so the ring is suppressed for pointer interactions.
- **Selected day focus ring**: a tighter inner white ring \`box-shadow: 0 0 0 2px #1976d2, 0 0 0 4px #ffffff, 0 0 0 6px #1976d2\` distinguishes focus from selection colour.

---

### Screen Reader Compatibility

- The \`role="grid"\` + \`role="row"\` + \`role="gridcell"\` hierarchy is announced correctly by NVDA, JAWS, and VoiceOver.
- \`<abbr title="Monday">M</abbr>\` day headers provide the full day name to screen readers without cluttering the visual layout — the abbreviation is visually compact but the tooltip/title is readable by AT.
- Each day button's \`aria-label\` (e.g. *"Wednesday, 5 April 2026"*) replaces the bare digit, giving full context on every focused cell.
- \`aria-live="polite"\` on the month heading ensures VoiceOver/NVDA announce month changes without interrupting the user.
- \`aria-selected\` on \`gridcell\` matches the ARIA grid pattern expectation; screen readers announce the selected day automatically.
- \`aria-current="date"\` on today's button allows AT to distinguish today from the selected date.

---

### Color Contrast

| Element | Foreground | Background | Ratio | WCAG criterion |
|---|---|---|---|---|
| Day number (default) | \`#000000\` (browser default) | \`#ffffff\` | **21 : 1** | AA text (4.5 : 1 min) ✓ |
| Day number (selected) | \`#ffffff\` | \`#1976d2\` | **4.66 : 1** | AA text (4.5 : 1 min) ✓ |
| Today border \`#1976d2\` | \`#1976d2\` | \`#ffffff\` | **4.66 : 1** | Non-text contrast (3 : 1 min) ✓ |
| Header buttons (\`◀\` / \`▶\`) | \`#000000\` | \`#ffffff\` | **21 : 1** | AA text ✓ |
| Focus outline \`#1976d2\` | \`#1976d2\` | \`#ffffff\` | **4.66 : 1** | Focus indicator (3 : 1 min) ✓ |
| Hover background \`#eeeeee\` | \`#000000\` | \`#eeeeee\` | **19.3 : 1** | Non-text contrast ✓ |
`,
      },
    },
  },
};

export default meta;

type Story = StoryObj<DatepickerComponent>;

export const Default: Story = {};

