import type { Meta, StoryObj } from '@storybook/angular';
import { Navbar } from '../../projects/ui-components/src/lib/components/navbar/navbar';


const meta: Meta<Navbar> = {
    title: 'Components/Navbar',
    component: Navbar,
    tags: ['autodocs'],
    parameters: {
        docs: {
            description: {
                component: `
A responsive navigation bar that collapses to a hamburger menu on mobile. Follows the [WAI-ARIA Navigation Landmark](https://www.w3.org/WAI/ARIA/apg/patterns/landmarks/examples/navigation.html) pattern.

## Basic Usage

\`\`\`html
<ui-navbar [options]="navOptions"></ui-navbar>
\`\`\`

\`\`\`typescript
navOptions = [
  { title: 'Home',     url: '/' },
  { title: 'Products', url: '/products' },
  { title: 'About',    url: '/about' },
  { title: 'Contact',  url: '/contact' },
];
\`\`\`

---

## Accessibility

### ARIA Attributes

| Attribute | Element | Value / Condition | Description |
|---|---|---|---|
| \`aria-label="Main navigation"\` | \`<nav>\` | Always | Names the navigation landmark. Required when a page has multiple \`<nav>\` elements so screen-reader landmark lists can distinguish them. |
| \`aria-label="Toggle menu"\` | Hamburger \`<button>\` | Always | Names the toggle button since it contains only a decorative glyph (\`☰\`) with no visible text. |
| \`aria-expanded="true|false"\` | Hamburger \`<button>\` | Reflects \`menuOpen\` signal | Announces whether the mobile menu is currently open or collapsed. Updates reactively via Angular's signal. |
| \`aria-controls="menu"\` | Hamburger \`<button>\` | Always | References the \`id="menu"\` of the \`<ul>\` it controls, making the relationship explicit to AT. |
| \`aria-hidden="true"\` | Hamburger glyph \`<span>\` | Always | Hides the decorative \`☰\` character from screen readers; the button's \`aria-label\` provides the accessible name instead. |

---

### Keyboard Navigation

**Hamburger toggle button** (mobile, \`< 768 px\`)

| Key | Action |
|---|---|
| **Enter** / **Space** | Toggle the menu open or closed (native \`<button>\` behaviour). When opening, focus moves to the first link inside the menu. |

**Within the open menu** (handled via \`handleMenuKey()\` on the \`<ul>\`)

| Key | Action |
|---|---|
| **Tab** | Move focus through the links in natural DOM order, then out to the next focusable element on the page. |
| **ArrowDown** | Move focus to the next link in the list. Stops at the last item (no wrapping). |
| **ArrowUp** | Move focus to the previous link in the list. Stops at the first item (no wrapping). |
| **Escape** | Close the menu and return focus to the hamburger toggle button. |

> On desktop (\`≥ 768 px\`) the menu is always visible via CSS (\`display: flex !important\`) and the toggle button is hidden. Links are navigated with Tab in the normal flow.

---

### Focus Management

- **Menu open**: \`toggleMenu()\` sets \`menuOpen\` to \`true\`, then moves focus to the first \`<a>\` in the menu via \`setTimeout\` (to wait for Angular's render cycle). This satisfies [WCAG 2.4.3 Focus Order](https://www.w3.org/TR/WCAG21/#focus-order).
- **Menu close via Escape**: \`handleMenuKey()\` sets \`menuOpen\` to \`false\` and returns focus to the hamburger button via \`setTimeout\`, restoring the user's position before the menu was opened.
- **Menu close via toggle button**: clicking the button again collapses the menu; focus remains on the toggle button naturally.
- **Focus indicators**:
  - Toggle button: \`outline: 2px solid #ffffff; outline-offset: 2px\` via \`:focus-visible\`
  - Nav links: same \`outline: 2px solid #ffffff; outline-offset: 2px\` via \`:focus-visible\`
  - White outline on a dark (\`#111\`) background provides maximum contrast for focus visibility.

---

### Screen Reader Compatibility

- The \`<nav aria-label="Main navigation">\` creates a named **Navigation** landmark. NVDA/JAWS users can jump to it via landmark navigation (\`D\` in NVDA, \`R\` in JAWS).
- The toggle button is announced as *"Toggle menu, button, collapsed"* (closed) or *"Toggle menu, button, expanded"* (open) — the signal-driven \`aria-expanded\` updates this in real time.
- The hamburger \`☰\` glyph is \`aria-hidden="true"\`; without this it would be announced as *"black trigram for heaven"* or similar by some screen readers.
- Links inside the \`<ul>\` are announced as *"Home, link"*, *"Products, link"*, etc. in standard list context.
- When the menu is hidden (\`display: none\`) on mobile, its links are unreachable by Tab and invisible to AT, preventing phantom tab stops.

---

### Color Contrast

| Element | Foreground | Background | Ratio | WCAG Criterion |
|---|---|---|---|---|
| Nav link text | \`#ffffff\` | \`#111111\` | **18.1 : 1** | AA text (4.5 : 1 min) ✓ |
| Toggle button glyph | \`#ffffff\` | \`#111111\` | **18.1 : 1** | AA text ✓ |
| Focus outline \`#ffffff\` | \`#ffffff\` | \`#111111\` | **18.1 : 1** | Focus indicator (3 : 1 min) ✓ |
`
            }
        }
    }
};

export default meta;

type Story = StoryObj<Navbar>;

export const Default: Story = {
    args: {
        options: [
            { title: 'Home', url: '#' },
            { title: 'Products', url: '#' },
            { title: 'About', url: '#' },
            { title: 'Contact', url: '#' },
        ]
    },
};
