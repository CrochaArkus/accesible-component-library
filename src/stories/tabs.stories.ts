import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular';
import { TabsComponent } from '../../projects/ui-components/src/lib/components/tabs/tabs';
import { TabComponent } from '../../projects/ui-components/src/lib/components/tab/tab';

const meta: Meta<TabsComponent> = {
  title: 'Components/tabs',
  component: TabsComponent,
  tags: ['autodocs'],
  decorators: [
    moduleMetadata({
      imports: [TabComponent]
    })
  ],
  parameters: {
    docs: {
      description: {
        component: `
A tabs widget following the [WAI-ARIA Tabs Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/) with roving-tabindex keyboard navigation.

## Basic Usage

\`\`\`html
<ui-tabs>
  <ui-tab label="Tab 1">Content 1</ui-tab>
  <ui-tab label="Tab 2">Content 2</ui-tab>
  <ui-tab label="Tab 3">
    <button>Button in Tab 3</button>
  </ui-tab>
</ui-tabs>
\`\`\`

---

## Accessibility

### ARIA Attributes

| Attribute | Element | Value / Condition | Description |
|---|---|---|---|
| \`role="tablist"\` | \`.tab-headers\` wrapper | Always | Groups all tab buttons into a widget landmark recognisable by screen readers. |
| \`role="tab"\` | Each \`<button>\` in the header | Always | Identifies each button as a tab control inside the \`tablist\`. |
| \`aria-selected="true|false"\` | Each \`<button role="tab">\` | Reflects active state | Communicates the selected tab to screen readers; announced as *"selected"* or *"not selected"* alongside the tab label. |
| \`aria-controls="[panelId]"\` | Each \`<button role="tab">\` | Always | Associates the tab button with its corresponding panel by ID, forming an explicit relationship. |
| \`tabindex="0"\` | Active \`<button role="tab">\` | Only active tab | Part of the **roving-tabindex** implementation — only the active tab is in the natural tab order. |
| \`tabindex="-1"\` | Inactive \`<button role="tab">\` elements | Non-active tabs | Removes inactive tabs from the tab order; arrow-key navigation moves focus between them. |
| \`role="tabpanel"\` | Each \`<div>\` inside \`<ui-tab>\` | Always | Marks the content region as a tab panel, presented in screen-reader panel/region navigation. |
| \`aria-labelledby="[tabButtonId]"\` | Each \`<div role="tabpanel">\` | Always | Names the panel after its controlling tab button, so screen readers announce: *"Content 1, Tab 1, tab panel"*. |
| \`tabindex="0"\` | Active panel | Only active panel | Allows keyboard users to Tab from the tablist directly into the panel content. |
| \`tabindex="-1"\` | Inactive panels | Non-active panels | Excludes hidden panels from the tab order. |
| \`[hidden]\` | Inactive panel \`<div>\` | Non-active panels | Hides inactive panel content from all users, including AT, without requiring \`*ngIf\` DOM destruction. |

---

### Keyboard Navigation

Implements the **roving-tabindex** model from the WAI-ARIA Authoring Practices Guide via the \`uiKeyboardNav\` directive.

| Key | Action |
|---|---|
| **Tab** | Moves focus into the tab list (landing on the currently active tab). Pressing **Tab** again moves focus to the active tab panel. |
| **Shift+Tab** | Reverse focus order: from panel content → active tab button → previous focusable element. |
| **ArrowRight** | Selects and focuses the next tab, wrapping from last to first. |
| **ArrowLeft** | Selects and focuses the previous tab, wrapping from first to last. |
| **Home** | Selects and focuses the first tab. |
| **End** | Selects and focuses the last tab. |
| **Enter** / **Space** | Not required — selection follows focus automatically when moving with arrow keys. Native button click still activates the tab when clicked. |

---

### Focus Management

- **Roving tabindex** — only the active \`[role="tab"]\` has \`tabindex="0"\`; all others have \`tabindex="-1"\`. This means Tab lands on exactly one tab button, not all of them.
- **Selection-follows-focus** — the \`uiKeyboardNav\` directive moves DOM focus *and* calls \`select()\` on the same keystroke, so the active tab and the focused element are always the same (the most common and expected model per APG).
- **Panel focus** — the active panel has \`tabindex="0"\` so keyboard users can Tab from the last tab button directly into the panel. The panel emits a visible focus ring via \`:focus-visible\`.
- **Focus indicators**:
  - Tab buttons: \`outline: 2px solid #005fcc; outline-offset: 2px\` via \`:focus-visible\`.
  - Tab panels: \`outline: 2px solid #005fcc; outline-offset: 2px\` via \`:focus-visible\`.
  - Both use \`:focus { outline: none }\` to suppress the ring for pointer interactions (WCAG 2.4.11 compliant).

---

### Screen Reader Compatibility

- When focus arrives on a tab button, screen readers announce: *"[Label], tab, [N] of [total], selected / not selected"* (exact wording varies by AT).
- Activating a tab immediately makes the panel accessible; \`[hidden]\` prevents AT from reading inactive panel content.
- Arrow-key navigation changes the active panel as focus moves — users hear the tab state change with each arrow press (\`aria-selected\` update).
- \`role="tabpanel"\` with \`aria-labelledby\` ensures the panel is named when navigating via screen-reader region / landmark menus.

---

### Color Contrast

| Element | Foreground | Background | Ratio | WCAG Criterion |
|---|---|---|---|---|
| Inactive tab label | \`#111111\` | \`#ffffff\` (page bg) | **18.1 : 1** | AA text (4.5 : 1 min) ✓ |
| Active tab label | \`#005fcc\` | \`#ffffff\` | **5.97 : 1** | AA text ✓ |
| Active tab bottom border (3 px) | \`#005fcc\` | \`#ffffff\` | **5.97 : 1** | Non-text contrast (3 : 1 min) ✓ |
| Tab list separator (2 px) | \`#767676\` | \`#ffffff\` | **4.54 : 1** | Non-text contrast ✓ |
| Focus outline \`#005fcc\` | \`#005fcc\` | \`#ffffff\` | **5.97 : 1** | Focus indicator (3 : 1 min) ✓ |
`,
      }
    }
  }
};

export default meta;

type Story = StoryObj<TabsComponent>;

export const Default: Story = {
  args: {},
  render: (args) => ({
    props: {
      ...args
    },
    template: `
      <ui-tabs>
        <ui-tab label="Tab 1">
          Content 1
        </ui-tab>

        <ui-tab label="Tab 2">
          Content 2
        </ui-tab>

        <ui-tab label="Tab 3">
          <div>Content 3</div>
          <button>Button in Tab 3</button>
        </ui-tab>
      </ui-tabs>
    `
  })
};

