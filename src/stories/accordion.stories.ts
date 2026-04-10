import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular';
import { AccordionComponent } from '../../projects/ui-components/src/lib/components/accordion/accordion';
import { AccordionItemComponent } from '../../projects/ui-components/src/lib/components/accordion-item-component/accordion-item-component';

const meta: Meta<AccordionComponent> = {
  title: 'Components/accordion',
  component: AccordionComponent,
  tags: ['autodocs'],
  decorators: [
    moduleMetadata({
      imports: [AccordionItemComponent]
    })
  ],
  parameters: {
    docs: {
      description: {
        component: `
An accordion component that allows users to expand and collapse sections of content. Only one section can be open at a time.

## Basic Usage

\`\`\`html
<ui-accordion>
  <ui-accordion-item title="Section 1">
    Content 1
  </ui-accordion-item>

  <ui-accordion-item title="Section 2">
    <div>Content 2</div>
    <button>Button in Section 2</button>
  </ui-accordion-item>
</ui-accordion>
\`\`\`

---

## Accessibility

### ARIA Attributes

| Attribute | Element | Description |
|---|---|---|
| \`aria-expanded="true|false"\` | Trigger \`<button>\` | Reflects whether the associated panel is open or closed. Updated on every toggle. |
| \`aria-controls="[panelId]"\` | Trigger \`<button>\` | Points to the \`id\` of the controlled content region. |
| \`role="region"\` | Content panel \`<div>\` | Marks the panel as a landmark region, surfaced in screen-reader landmark navigation. |
| \`aria-labelledby="[buttonId]"\` | Content panel \`<div>\` | Names the region after its trigger button so screen readers announce *"Section 1 – region"*. |

Each trigger is wrapped in an \`<h3>\` element, giving the accordion a proper heading structure in the document outline.

---

### Keyboard Navigation

Follows the [WAI-ARIA Accordion Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/accordion/).

| Key | Action |
|---|---|
| **Enter** / **Space** | Toggle the focused accordion panel open or closed (native \`<button>\` behaviour). |
| **ArrowDown** | Move focus to the next accordion header. Wraps are not applied — focus stops at the last item. |
| **ArrowUp** | Move focus to the previous accordion header. Focus stops at the first item. |
| **Home** | Move focus to the first accordion header. |
| **End** | Move focus to the last accordion header. |
| **Tab** | Move focus through interactive elements inside an open panel, then to the next focusable element on the page. Arrow-key navigation is intentionally suppressed for elements inside the panel — only the header trigger participates in arrow-key handling. |

---

### Focus Management

- Focus remains on the trigger button when a panel opens or closes — it is never moved programmatically to the panel content.
- Arrow-key navigation calls a public \`focus()\` method on each \`AccordionItemComponent\`, which delegates to the underlying \`<button>\` via \`@ViewChild\`.
- Focus indicator: \`outline: 2px solid #0052cc; outline-offset: 2px\` applied via \`:focus-visible\` (suppressed for pointer interaction with \`&:focus { outline: none }\`).

---

### Screen Reader Compatibility

- The trigger is a native \`<button type="button">\`, announced as *"button"* by all screen readers without requiring an explicit \`role\`.
- \`aria-expanded\` state change is announced immediately on activation (e.g. *"Section 1, expanded, button"* → *"Section 1, collapsed, button"*).
- The content panel uses \`[hidden]\` (not \`*ngIf\`) so the DOM node and ARIA relationships remain intact while the panel is collapsed. Screen readers correctly ignore \`hidden\` elements.
- \`role="region"\` + \`aria-labelledby\` allows users to jump directly to open panels via landmark navigation in NVDA, JAWS, and VoiceOver.

---

### Color Contrast

| Element | Foreground | Background | Ratio | WCAG Criterion |
|---|---|---|---|---|
| Trigger label text | \`#000000\` | \`#f5f5f5\` | ~18.1 : 1 | AA / AAA (4.5 : 1 min) ✓ |
| Trigger border | \`#000000\` | \`#f5f5f5\` | ~18.1 : 1 | Non-text contrast (3 : 1 min) ✓ |
| Focus outline (\`#0052cc\`) | \`#0052cc\` | \`#f5f5f5\` | ~5.7 : 1 | Focus indicator (3 : 1 min) ✓ |
`
      }
    }
  }
};

export default meta;

type Story = StoryObj<AccordionComponent>;

export const Default: Story = {
  args: {
  },
  render: (args) => ({
    props: args,
    template: `
      <ui-accordion>
  <ui-accordion-item title="Section 1">
    Content 1
  </ui-accordion-item>

  <ui-accordion-item title="Section 2">
    <div>Content 2</div>
    <button>Button in Section 2</button>
  </ui-accordion-item>
</ui-accordion>
    `
  })

};
