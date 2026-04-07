import type { Meta, StoryObj } from '@storybook/angular';
import { TableComponent } from '../../projects/ui-components/src/lib/components/table/table';

const meta: Meta<TableComponent> = {
  title: 'Components/table',
  component: TableComponent,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
A data table with client-side sorting and pagination. Follows [WCAG 1.3.1 Info and Relationships](https://www.w3.org/TR/WCAG21/#info-and-relationships) for table structure and [WAI-ARIA sortable column headers](https://www.w3.org/WAI/ARIA/apg/patterns/table/).

## Basic Usage

\`\`\`html
<ui-table
  [columns]="columns"
  [data]="data"
  [pageSize]="5"
  caption="Employee directory"
></ui-table>
\`\`\`

\`\`\`typescript
columns = [
  { key: 'name', label: 'Name' },
  { key: 'age',  label: 'Age'  },
  { key: 'city', label: 'City' },
];

data = [
  { name: 'Alice', age: 30, city: 'New York' },
  // …
];
\`\`\`

---

## Accessibility

### ARIA Attributes

| Attribute | Element | Value / Condition | Description |
|---|---|---|---|
| \`aria-label="[caption]"\` | \`<table>\` | \`[caption]\` input provided | Names the table directly when an explicit caption string is passed. |
| \`aria-labelledby="[captionId]"\` | \`<table>\` | No \`[caption]\` input | References the visually-hidden \`<caption>\` element generated automatically. Ensures the table always has an accessible name. |
| \`<caption class="visually-hidden">\` | \`<caption>\` | No \`[caption]\` input | Provides a default *"Data table"* caption read by screen readers but hidden visually via the \`.visually-hidden\` utility class. |
| \`scope="col"\` | Each \`<th>\` | Always | Associates each header cell with its column, satisfying [WCAG 1.3.1](https://www.w3.org/TR/WCAG21/#info-and-relationships). Allows screen readers to announce the column name before each data cell. |
| \`aria-sort="ascending\|descending\|none"\` | Each \`<th>\` | Reflects sort state | Communicates the current sort direction to screen readers. \`"none"\` is set on unsorted columns (not omitted), satisfying the ARIA spec requirement that all sortable columns carry the attribute. |
| \`aria-hidden="true"\` | Sort icon \`<span>\` | Always | Hides the decorative ↕ / ↑ / ↓ characters from AT; \`aria-sort\` communicates the sort state programmatically. |
| \`aria-label="Previous page"\` | Prev \`<button>\` | Always | Names the button for screen readers. |
| \`aria-label="Next page"\` | Next \`<button>\` | Always | Names the button for screen readers. |
| \`aria-live="polite"\` | Pagination status \`<div>\` | Always | Announces the current page change (*"Page 2 of 4"*) without interrupting ongoing speech. The element is visually hidden but always in the DOM. |
| \`aria-atomic="true"\` | Pagination status \`<div>\` | Always | Ensures the complete *"Page X of Y"* string is read as a single unit. |
| \`aria-label="Table pagination"\` | \`<nav>\` | Always | Names the pagination landmark so it appears distinctly in screen-reader landmark lists. |

---

### Keyboard Navigation

**Sort buttons** (inside \`<th>\` cells)

| Key | Action |
|---|---|
| **Tab** / **Shift+Tab** | Move focus between sort buttons and pagination buttons in DOM order. |
| **Enter** / **Space** | Activate: sort ascending on first press, toggle to descending on second press. Announces new \`aria-sort\` value to screen readers. |

**Pagination buttons**

| Key | Action |
|---|---|
| **Tab** / **Shift+Tab** | Navigate between Prev and Next buttons. |
| **Enter** / **Space** | Activate. Disabled buttons (\`[disabled]\`) are removed from the tab order by the browser automatically. |

> Sort and pagination controls are native \`<button type="button">\` elements — no custom keyboard handling is required.

---

### Focus Management

- Focus is not moved programmatically on sort or page change — the user's focus stays on the activated button, which is the expected, least-disruptive behaviour for table controls.
- The \`aria-live\` region announces page changes without moving focus, keeping the user's context intact.
- **Disabled pagination buttons**: The native \`[disabled]\` attribute removes them from the tab order and announces them as unavailable.
- **Focus indicators**:
  - Sort buttons: \`outline: 2px solid #005fcc; outline-offset: -2px\` (inset, to stay within the \`<th>\` boundary) via \`:focus-visible\`
  - Pagination buttons: \`outline: 2px solid #005fcc; outline-offset: 2px\` via \`:focus-visible\`
  - Both suppress the ring for pointer interactions via \`:focus { outline: none }\`.

---

### Screen Reader Compatibility

- The \`<table>\` with \`scope="col"\` headers gives screen readers full column context for every data cell — e.g. *"Alice, Name column; 30, Age column; New York, City column"*.
- \`aria-sort\` on \`<th>\` is announced when focus moves to a sort button: *"Name, column header, ascending, button"*. Toggling announces the new state immediately.
- Sort icons (↕ ↑ ↓) are \`aria-hidden="true"\` so they are not read alongside \`aria-sort\`.
- The \`aria-live="polite"\` region announces page navigation: *"Page 2 of 4"* after each Prev / Next activation, without requiring the user to navigate to a status element.
- The \`<caption>\` (or \`aria-label\`) names the table when screen-reader users navigate via the Tables list (NVDA + Ctrl+F7, VoiceOver rotor).

---

### Color Contrast

| Element | Foreground | Background | Ratio | WCAG Criterion |
|---|---|---|---|---|
| Header cell text | \`#111111\` | \`#f0f0f0\` | **16.2 : 1** | AA text (4.5 : 1 min) ✓ |
| Data cell text | \`#111111\` | \`#ffffff\` | **18.1 : 1** | AA text ✓ |
| Cell border | \`#767676\` | \`#ffffff\` | **4.54 : 1** | Non-text contrast (3 : 1 min) ✓ |
| Pagination button text | \`#111111\` | \`#ffffff\` | **18.1 : 1** | AA text ✓ |
| Pagination button border | \`#767676\` | \`#ffffff\` | **4.54 : 1** | Non-text contrast ✓ |
| Sort icon | \`#555555\` | \`#f0f0f0\` | **5.74 : 1** | AA text ✓ (decorative, but passes anyway) |
| Focus outline \`#005fcc\` | \`#005fcc\` | \`#ffffff\` | **5.97 : 1** | Focus indicator (3 : 1 min) ✓ |
| Disabled buttons | all at 50% opacity | — | — | Exempt — disabled controls excluded from contrast requirements (WCAG 1.4.3 exception) |
`
      }
    }
  }
};

export default meta;

type Story = StoryObj<TableComponent>;

export const Default: Story = {
  args: {
    columns: [
      { key: 'name', label: 'Name' },
      { key: 'age', label: 'Age' },
      { key: 'city', label: 'City' }
    ],
    data: [
      { name: 'Alice', age: 30, city: 'New York' },
      { name: 'Bob', age: 25, city: 'Los Angeles' },
      { name: 'Charlie', age: 35, city: 'Chicago' },
      { name: 'David', age: 28, city: 'Miami' },
      { name: 'Eve', age: 22, city: 'Seattle' },
      { name: 'Frank', age: 40, city: 'Boston' }
    ],
    pageSize: 2
  },
  render: (args) => ({
    props: {
      ...args
    },
    template: `
      <ui-table
        [columns]="columns"
        [data]="data"
        [pageSize]="pageSize"
      ></ui-table>
    `
  })
};
