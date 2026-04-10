import type { Meta, StoryObj } from '@storybook/angular';
import { SkipNav } from '../../projects/ui-components/src/lib/components/skip-nav/skip-nav';

const meta: Meta<SkipNav> = {
    title: 'Components/SkipNav',
    component: SkipNav,
    tags: ['autodocs'],
    parameters: {
        docs: {
            description: {
                component: `
A skip navigation link that is visually hidden until focused, allowing keyboard users to bypass repeated navigation and jump directly to the main content. Implements [WCAG 2.4.1 Bypass Blocks (Level A)](https://www.w3.org/TR/WCAG21/#bypass-blocks).

## Basic Usage

Place this component as the **very first element** inside \`<body>\`, before any navigation or header content. The \`url\` must match the \`id\` of the landmark that contains the main content.

\`\`\`html
<!-- 1. Add skip link as first element -->
<lib-skip-nav [option]="{ title: 'Skip to main content', url: '#main-content' }"></lib-skip-nav>

<!-- 2. Mark the target landmark -->
<main id="main-content">
  <!-- page content -->
</main>
\`\`\`

---

## Accessibility

### ARIA Attributes

The component renders a plain native \`<a>\` element. No explicit ARIA attributes are required or added because:

| Why no ARIA needed | Explanation |
|---|---|
| Native \`<a href>\` | Announced as *"link"* by all screen readers automatically. No \`role="link"\` needed. |
| Visible text label | The link text (e.g. *"Skip to main content"*) is the accessible name — no \`aria-label\` needed. |
| In-page anchor | \`href="#main-content"\` is a standard fragment link. AT announces the destination landmark when focus arrives. |

> Adding redundant ARIA to a well-structured native element would increase noise without benefit.

---

### Keyboard Navigation

| Key | Action |
|---|---|
| **Tab** (first press on page) | Brings the skip link into view and moves focus to it. The link is the first focusable element on the page. |
| **Enter** | Activates the link, moving focus and scroll position to the element with the matching \`id\` (e.g. \`#main-content\`). Native \`<a>\` behaviour. |
| **Tab** (again, without activating) | Moves focus to the next focusable element; the skip link returns off-screen. |

> The link **must be the first focusable element** on the page for this pattern to be effective. Keyboard users can then press Tab once and Enter to skip all repeated navigation.

---

### Focus Management

- The link is positioned off-screen (\`top: -40px\`, \`position: fixed\`) until it receives focus.
- On \`:focus\` / \`:focus-visible\` the link slides into view (\`top: 0\`), making it visible to sighted keyboard users.
- Focus indicator:
  \`\`\`scss
  &:focus, &:focus-visible {
    top: 0;
    outline: 2px solid #ffffff;
    outline-offset: 2px;
  }
  \`\`\`
  White outline on \`#000000\` background — 21:1 contrast ratio, far exceeding the 3:1 minimum for focus indicators ([WCAG 2.4.11](https://www.w3.org/TR/WCAG22/#focus-appearance)).
- \`position: fixed\` (not \`absolute\`) ensures the link appears at the top of the **viewport** regardless of scroll position, so it is always reachable even on long pages.
- \`z-index: 9999\` prevents any other element from overlapping the visible skip link.
- When activated, the browser moves focus to the target element (\`#main-content\`). The target should be a focusable landmark (e.g. \`<main tabindex="-1">\`) to ensure screen readers announce the destination correctly.

---

### Screen Reader Compatibility

- Announced as *"Skip to main content, link"* on first Tab press in NVDA, JAWS, and VoiceOver.
- On activation, screen readers move to and announce the target landmark — e.g. *"main, region"* — which orients the user to the new location.
- The link is always present in the DOM (not conditionally rendered), so it is always reachable via AT's link list (\`NVDA + F7\`, \`Links List\` in JAWS, \`VoiceOver rotor\`).
- \`text-decoration: underline\` provides a secondary visual cue that this is a link (in addition to the role announcement).

---

### Color Contrast

| Element | Foreground | Background | Ratio | WCAG Criterion |
|---|---|---|---|---|
| Link text | \`#ffffff\` | \`#000000\` | **21 : 1** | AA text (4.5 : 1 min) ✓ |
| Focus outline \`#ffffff\` | \`#ffffff\` | \`#000000\` | **21 : 1** | Focus indicator (3 : 1 min) ✓ |
`
            }
        }
    }
};

export default meta;

type Story = StoryObj<SkipNav>;

export const Default: Story = {
    render: () => ({
        template: `
            <lib-skip-nav [option]="{ title: 'Skip to main content', url: '#main-content' }"></lib-skip-nav>
            `
    }),
};

