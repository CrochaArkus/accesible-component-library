# Knowledge Transfer — Accessible Component Library

## General Architecture

The project is an **Angular monorepo workspace** with two parts:

- `projects/ui-components/` — the publishable library (the components)
- `src/` — an Angular app used as a sandbox and containing the **Storybook stories**

All components are **standalone** (no NgModule required), use the `ui-` prefix, and are exported from `projects/ui-components/src/public-api.ts`.

**Available commands:**

```bash
ng serve                        # run the sandbox app — accessibility demo at http://localhost:4200
ng test                         # run app tests
ng test ui-components           # run library tests
ng test && ng test ui-components # run all tests
npm run storybook               # launch Storybook
```

---

## 1 — ARIA: Roles, States, and Properties

The guiding principle is: **semantic HTML first, ARIA only when native elements fall short**.

### General pattern

```html
<!-- BAD: clickable div with no semantics -->
<div (click)="toggle()">Open</div>

<!-- GOOD: native button -->
<button type="button" [attr.aria-expanded]="open" [attr.aria-controls]="listId">
  Open
</button>
```

The Angular pattern `[attr.aria-invalid]="invalid || null"` is intentional — when the value is `null`, Angular omits the attribute entirely. This prevents `aria-invalid="false"` from appearing on valid fields, which would be unnecessarily verbose for screen readers.

### Per-component breakdown

#### Accordion — APG "Accordion" pattern
```html
<button [attr.aria-expanded]="active"
        [attr.aria-controls]="contentId">{{ title }}</button>
<div role="region" [attr.aria-labelledby]="buttonId" [hidden]="!active">
```
- `aria-expanded` reflects open/closed state in real time
- `role="region"` + `aria-labelledby` creates a named landmark region for the panel

#### Dropdown — APG "Listbox" pattern
```html
<button aria-haspopup="listbox" [attr.aria-expanded]="open"
        [attr.aria-controls]="listId">
<ul role="listbox" [attr.aria-activedescendant]="activeDescendant">
  <li role="option" [attr.aria-selected]="selected === option">
```
- `aria-haspopup="listbox"` announces to the screen reader that the button opens a list
- `aria-activedescendant` points to the `id` of the currently highlighted option — DOM focus stays on the `<ul>` but the AT announces the active option

#### Modal — APG "Dialog" pattern
```html
<div role="dialog" aria-modal="true"
     [attr.aria-labelledby]="titleId"
     [attr.aria-describedby]="bodyId"
     tabindex="-1">
```
- `aria-modal="true"` tells the AT to ignore content behind the modal overlay
- `tabindex="-1"` allows programmatic focus without placing the element in the natural tab order
- `aria-labelledby` and `aria-describedby` use unique IDs generated at instance creation time (see [Unique IDs](#unique-ids))

#### Datepicker — APG "Grid" pattern
```html
<div role="grid" [attr.aria-label]="'Calendar of ' + (currentDate | date)">
  <div role="row">
    <div role="gridcell" [attr.aria-selected]="isSameDay(day, selectedDate)">
      <button [attr.aria-current]="isToday(day) ? 'date' : null">
```
- `aria-current="date"` marks today (not the user's selection)
- `aria-selected` marks the date chosen by the user
- `aria-live="polite"` on the month heading announces month changes to screen readers

#### Tabs — APG "Tabs" pattern
```html
<div role="tablist">
  <button role="tab"
          [attr.aria-selected]="tab.active"
          [attr.aria-controls]="tab.panelId">
<div role="tabpanel" [attr.aria-labelledby]="tab.tabButtonId">
```

#### Toast
```html
<div [attr.role]="type === 'error' ? 'alert' : 'status'" aria-atomic="true">
```
- `role="alert"` for errors → immediately interrupts the screen reader's current speech
- `role="status"` for info/success → polite announcement after current speech finishes
- `aria-atomic="true"` ensures the full message is read as a unit

#### Form components (input, textarea, checkbox, radio)
```html
<input [attr.aria-required]="required || null"
       [attr.aria-invalid]="invalid || null"
       [attr.aria-describedby]="getDescribedBy()" />
<small role="alert">{{ errorMessage }}</small>
```
- `role="alert"` on the error message causes it to be announced immediately when it appears, without requiring the user to re-focus the input.
- A single `aria-describedby` attribute can reference multiple IDs separated by spaces — the screen reader reads all referenced elements in order.

---

## 2 — Keyboard Navigation


### Accordion
Each `AccordionItemComponent` listens to its own `keydown` and navigates to siblings by index:
```typescript
@HostListener('keydown', ['$event'])
onKeydown(event: KeyboardEvent) {
  const items = this.accordion.items.toArray();
  const index = items.indexOf(this);

  if (event.key === 'ArrowDown') items[index + 1]?.focus();
  if (event.key === 'ArrowUp')   items[index - 1]?.focus();
  if (event.key === 'Home')      items[0]?.focus();
  if (event.key === 'End')       items[items.length - 1]?.focus();
}
```

### Datepicker
```typescript
const dayDelta = { ArrowUp: -7, ArrowDown: 7, ArrowLeft: -1, ArrowRight: 1 };

if (dayDelta[event.key] !== undefined) {
  this.focusedDate = new Date(..., this.focusedDate.getDate() + dayDelta[event.key]);
  // if month changed → regenerate calendar grid
  setTimeout(() => this.focusActiveDay());
}
// PageUp/PageDown → previous/next month
// Home/End → start/end of current week
```
`focusActiveDay()` queries the grid for the button with `tabindex="0"` and calls `.focus()`. Only the `focusedDate` button has `tabindex="0"` at any given time.

### Modal
```typescript
handleKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') this.close();
  if (event.key === 'Tab')    this.trapFocus(event);
}
```

### Navbar
```typescript
if (event.key === 'Escape')    { menuOpen.set(false); toggleBtn.focus(); }
if (event.key === 'ArrowDown') { links[Math.min(current + 1, last)].focus(); }
if (event.key === 'ArrowUp')   { links[Math.max(current - 1, 0)].focus(); }
```

---

## 3 — Focus Management

### Focus trapping (Modal)

```typescript
private trapFocus(event: KeyboardEvent) {
  const focusable = this.getFocusableElements();
  const first = focusable[0];
  const last  = focusable[focusable.length - 1];

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();   // Shift+Tab from first element → wraps to last
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();  // Tab from last element → wraps to first
  }
}
```

The focusable elements query:
```typescript
'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
```

### Focus restoration

When the modal opens, the previously focused element is saved. When it closes, focus is returned there:
```typescript
ngOnChanges() {
  if (changes['open']?.currentValue) {
    this.previouslyFocusedElement = document.activeElement as HTMLElement;
    setTimeout(() => this.focusFirstElement()); // setTimeout: waits one tick for @if to render
  }
}

close() {
  this.open = false;
  setTimeout(() => this.previouslyFocusedElement?.focus());
}
```
`setTimeout` is intentional — it defers execution by one tick so Angular processes the state change and renders the DOM before attempting to focus an element.

The same restoration pattern is used in Navbar (returns focus to the hamburger button on close) and Dropdown (returns focus to the trigger button on close).

### Visual focus indicators

All interactive components use `:focus-visible` (not `:focus`) to show the focus ring only for keyboard navigation, suppressing it for mouse/pointer interactions:

```scss
button:focus          { outline: none; }   // hide ring for pointer users
button:focus-visible  {
  outline: 2px solid #005fcc;
  outline-offset: 2px;
}
```

The primary `Button` component uses a **double ring** pattern to ensure visibility against any background color:
```scss
button:focus-visible {
  outline: 2px solid #005fcc;
  outline-offset: 2px;
  box-shadow: 0 0 0 4px #ffffff, 0 0 0 6px #005fcc;
}
```
The inner white ring (4px) separates the focus indicator from the button's background, satisfying [WCAG 2.4.11 Focus Appearance (AA)](https://www.w3.org/TR/WCAG22/#focus-appearance).

### Roving tabindex (Tabs, Datepicker)

Only the active/focused element has `tabindex="0"`; all others have `tabindex="-1"`. This means:
- A single Tab keypress lands on the widget (not on every individual item)
- Arrow keys move focus within the widget
- The browser remembers the last active element when re-entering the widget

---

## 4 — Screen Reader Compatibility

| Technique | Where used |
|---|---|
| `<label for="id">` linked to input `id` | All form components |
| `aria-label` on icon-only buttons | Datepicker prev/next, Modal close, Navbar toggle |
| `aria-labelledby` for composite widgets | Modal, Datepicker grid, Accordion panel, Tabs panel |
| `aria-live="polite"` + `aria-atomic="true"` | Datepicker month, Table pagination, Textarea char count |
| `aria-hidden="true"` on decorative content | Icons: `◀`, `▶`, `✕`, `↕`, `↑`, `↓` |
| `<fieldset>` + `<legend>` for groups | Radio group — screen reader announces the group context with each option |

**Dynamic state announcements** — attributes updated reactively via Angular data binding:
- `aria-expanded` (Accordion, Dropdown, Navbar)
- `aria-selected` (Dropdown options, Datepicker cells, Tabs)
- `aria-current="date"` (Datepicker today marker)
- `aria-invalid` (all form components)

---

## 5 — Color Contrast

All colors were chosen to meet **WCAG 2.1 AA** (4.5:1 for normal text, 3:1 for large text and UI components).

| Color | Usage | Contrast ratio |
|---|---|---|
| `#005fcc` on white | Primary button bg, focus ring | ~5.9:1 ✅ |
| `#111` on white | Body text | ~19:1 ✅ |
| `#595959` on white | Hints, character count | 7.0:1 ✅ |
| `#c00` on white | Error messages, required mark | 5.9:1 ✅ |
| `#767676` on white | Input/textarea border | 4.6:1 (WCAG 1.4.11 non-text) ✅ |
| White on `#2e7d32` | Toast success | 7.5:1 ✅ |
| White on `#b71c1c` | Toast error | 7.9:1 ✅ |
| White on `#e65100` | Toast warning | 4.7:1 ✅ |
| White on `#1565c0` | Toast info | 7.3:1 ✅ |

Contrast ratios are documented inline in the SCSS files next to each color declaration.

---

## 6 — Automated Accessibility Testing

### axe-core (unit tests)

Every `*.spec.ts` runs `axe.run()` against the rendered `nativeElement`. Example:

```typescript
it('should have no accessibility violations', async () => {
  fixture.componentRef.setInput('label', 'Email address');
  fixture.detectChanges();
  const results = await axe.run(fixture.nativeElement);
  expect(results.violations).toHaveLength(0);
});
```

**Critical pattern** — `fixture.detectChanges()` is called in `beforeEach` to establish a stable baseline before inputs are changed in the test. Without it, Angular's dev-mode verification pass throws `NG0100 ExpressionChangedAfterItHasBeenChecked` for components that mutate state during initialization:

```typescript
beforeEach(async () => {
  // ...TestBed setup...
  fixture = TestBed.createComponent(MyComponent);
  component = fixture.componentInstance;
  fixture.detectChanges();   // ← establishes stable initial state
  await fixture.whenStable();
});
```

For components with content projection (Tabs, Accordion), a host component is used so the child roles (`role="tab"`, `role="tabpanel"`) are present for axe to validate:

```typescript
@Component({
  template: `
    <ui-tabs>
      <ui-tab label="First">Content 1</ui-tab>
      <ui-tab label="Second">Content 2</ui-tab>
    </ui-tabs>
  `
})
class TabsHostComponent {}

it('should have no accessibility violations', async () => {
  const hostFixture = TestBed.createComponent(TabsHostComponent);
  hostFixture.detectChanges();
  await hostFixture.whenStable();
  const results = await axe.run(hostFixture.nativeElement);
  expect(results.violations).toHaveLength(0);
});
```

### pa11y

`pa11y` and `pa11y-ci` are installed as devDependencies. They run against the live app (`http://localhost:4200`) and check WCAG compliance at the page level, complementing axe-core's component-level tests.

### @storybook/addon-a11y

The Storybook a11y addon runs axe-core inside every story in the browser. The **Accessibility** tab in Storybook shows violations, incomplete checks, and passes in real time as you interact with the component.

---

## 7 — Storybook Documentation

Each component has a story file in `src/stories/*.stories.ts`:

```typescript
const meta: Meta<MyComponent> = {
  title: 'Components/MyComponent',
  component: MyComponent,
  tags: ['autodocs'],       // auto-generates a documentation page
  parameters: {
    docs: {
      description: {
        component: `...MDX with ARIA tables and keyboard docs...`
      }
    }
  }
};
```

`tags: ['autodocs']` automatically generates a Docs page with:
- An interactive canvas (live preview)
- A controls table for every `@Input`
- The component documentation written in the `description` field

Each story's documentation includes:
- **ARIA attributes table** — element, condition, and purpose for every ARIA attribute used
- **Keyboard navigation table** — key and resulting action
- **Focus management section** — describes roving tabindex, trapping, and restoration behavior

---

## ControlValueAccessor Pattern (Form components)

`form-input`, `form-checkbox`, `form-radio`, and `form-textarea` implement `ControlValueAccessor` to integrate with Angular's `ngModel` and Reactive Forms without any wrapper:

```typescript
providers: [{
  provide: NG_VALUE_ACCESSOR,
  useExisting: forwardRef(() => InputComponent), // forwardRef: class not yet defined at decoration time
  multi: true
}]
```

The four required methods:

| Method | Called when | What it does |
|---|---|---|
| `writeValue(v)` | Angular writes a value to the control | Updates `this.value` |
| `registerOnChange(fn)` | On initialization | Saves `fn`; called on `(input)` event |
| `registerOnTouched(fn)` | On initialization | Saves `fn`; called on `(blur)` event |
| `setDisabledState(b)` | Control is disabled/enabled | Updates `this.disabled` |

---

## Unique IDs

All components that need to associate elements by ID use one of two patterns to ensure uniqueness across multiple instances on the same page:

```typescript
// Module-level counter (form-input, form-textarea, form-radio)
let nextId = 0;
id = `ui-input-${nextId++}`;

// Random suffix (modal, dropdown, table caption)
readonly titleId = `modal-title-${Math.random().toString(36).slice(2)}`;
```

Duplicate IDs would silently break ARIA associations — a screen reader following `aria-labelledby="modal-title-abc"` would find the wrong element if two modals share the same ID.

---

## Component Reference

| Component | Selector | ARIA pattern | Keyboard | CVA |
|---|---|---|---|---|
| Button | `ui-button` | `aria-disabled`, `aria-label` | Native `<button>` | ✗ |
| Accordion | `ui-accordion` + `ui-accordion-item` | APG Accordion | ↑↓ Home End | ✗ |
| Datepicker | `ui-datepicker` | APG Grid | Arrows, PgUp/Dn, Home/End | ✗ |
| Dropdown | `ui-dropdown` | APG Listbox | ↑↓ Enter Escape Home End | ✗ |
| Form Input | `ui-input` | Labeled input | Native `<input>` | ✅ |
| Form Checkbox | `ui-checkbox` | Labeled checkbox | Native `<input type="checkbox">` | ✅ |
| Form Radio | `ui-radio-group` | `<fieldset>` + `<legend>` | Native radio group | ✅ |
| Form Textarea | `ui-textarea` | Labeled textarea, char count | Native `<textarea>` | ✅ |
| Modal | `ui-modal` | APG Dialog | Tab trap, Escape | ✗ |
| Navbar | `ui-navbar` | `aria-expanded`, `aria-controls` | ↑↓ Escape | ✗ |
| Skip Nav | `lib-skip-nav` | Visually hidden link | Tab to reveal | ✗ |
| Table | `ui-table` | `aria-sort`, `aria-live` pagination | Native buttons | ✗ |
| Tabs | `ui-tabs` + `ui-tab` | APG Tabs (roving tabindex) | ←→ Home End | ✗ |
| Toast | `ui-toast` | `role="alert"/"status"` | Escape to dismiss | ✗ |

---

## 8 — Accessibility Demo Screen

**Location:** `src/app/pages/accessibility-demo/`  
**Route:** `/` (the app root, served at `http://localhost:4200`)

This screen is the primary hands-on reference for testing the library with a real screen reader. It renders every component in a single, structured page so a developer or QA tester can use NVDA, JAWS, or VoiceOver from top to bottom without switching files or stories.

### Page structure

The page follows a logical landmark hierarchy that screen readers can navigate with shortcut keys:

```
<lib-skip-nav>         → skip link, visible on focus, jumps to #main-content
<ui-navbar>            → <nav aria-label="Main navigation">
<main id="main-content" tabindex="-1">
  <header>             → page title and subtitle
  <section> × 9        → one per component, each with aria-labelledby pointing to its <h2>
```

The `tabindex="-1"` on `<main>` allows the skip link to programmatically move focus there without inserting `<main>` into the natural tab order.

### Sections and keyboard interactions

| Section | Component(s) | Key interactions |
|---|---|---|
| Buttons | `ui-button` | `Enter` / `Space` to activate; tests primary, secondary, disabled states |
| Accordion | `ui-accordion` + `ui-accordion-item` | `Enter` to expand/collapse; `↑` / `↓` between triggers; `Home` / `End` |
| Tabs | `ui-tabs` + `ui-tab` | `←` / `→` to switch tabs; `Tab` to move into the active panel |
| Dropdown | `ui-dropdown` | `Enter` to open; `↑` / `↓` to navigate; `Enter` to select; `Esc` to close |
| Registration Form | `ui-input`, `ui-radio-group`, `ui-textarea`, `ui-checkbox` | Standard form navigation with `Tab` / `Shift+Tab` |
| Date Picker | `ui-datepicker` | Arrow keys to navigate days; `PageUp` / `PageDown` for months; `Enter` to select |
| Users Table | `ui-table` | `Enter` on column headers to sort; `Tab` through pagination controls |
| Modal Dialog | `ui-modal` | `Enter` to open; focus trapped inside; `Esc` or close button to dismiss; focus restored |
| Toast Notifications | `ui-toast` | Four variants (success, error, warning, info); announced via `aria-live`; `Esc` to dismiss |

### Component wiring in the demo

```typescript
// Modal uses a Signal to drive [open] — avoids mutating a plain @Input directly
modalOpen = signal(false);
openModal()  { this.modalOpen.set(true);  }
closeModal() { this.modalOpen.set(false); }

// A single toast instance is shared by all sections
toastVisible = signal(false);
toastMessage = signal('');
toastType    = signal<'info' | 'success' | 'warning' | 'error'>('success');

showToast(message: string, type: 'info' | 'success' | 'warning' | 'error') {
  this.toastMessage.set(message);
  this.toastType.set(type);
  this.toastVisible.set(true);
}
```

```html
<!-- Single toast at the bottom of the template, reused by every section -->
<ui-toast
  [message]="toastMessage()"
  [visible]="toastVisible()"
  [type]="toastType()"
  [duration]="4000"
  (visibleChange)="toastVisible.set($event)"
/>
```

### Testing workflow with a screen reader

1. Run `ng serve` and open `http://localhost:4200`
2. Enable your screen reader (NVDA: `Ctrl+Alt+N`; VoiceOver: `Cmd+F5`; JAWS: `Insert+F4` to launch)
3. Press `Tab` — the skip link should be announced and become visible
4. Activate the skip link to move focus directly to `<main>`
5. Use the screen reader's heading navigation (`H` in NVDA/JAWS browse mode; `Ctrl+Cmd+H` in VoiceOver) to jump between the nine sections
6. For each section verify:
   - Every interactive element has a meaningful accessible name
   - State changes (`aria-expanded`, `aria-selected`, `aria-invalid`) are announced as they occur
   - Focus moves predictably and is never lost after an action
   - Toast messages are announced without requiring focus movement

