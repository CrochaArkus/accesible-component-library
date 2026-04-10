# Accessible Component Library

An Angular component library built with **accessibility as a first-class concern**. Every component follows the [WAI-ARIA Authoring Practices Guide (APG)](https://www.w3.org/WAI/ARIA/apg/) patterns and is tested with screen readers, automated axe-core audits, and pa11y.

---

## Overview

This is an Angular monorepo with two parts:

| Path | Purpose |
|------|---------|
| `projects/ui-components/` | Publishable Angular library — the components |
| `src/` | Sandbox application — Storybook stories and the accessibility demo screen |

---

## Components

| Component | Selector | Description |
|-----------|----------|-------------|
| Button | `<ui-button>` | Accessible button with variant and disabled state |
| Accordion | `<ui-accordion>` | Collapsible panels, APG Accordion pattern |
| Datepicker | `<ui-datepicker>` | Date input with keyboard navigation |
| Dropdown | `<ui-dropdown>` | Custom select using listbox pattern |
| Form Input | `<ui-form-input>` | Text input with label and validation |
| Form Checkbox | `<ui-form-checkbox>` | Accessible checkbox with CVA support |
| Form Radio | `<ui-form-radio>` | Radio group with CVA support |
| Form Text Area | `<ui-form-text-area>` | Multiline text input with label |
| Modal | `<ui-modal>` | Focus-trapped dialog, APG Dialog pattern |
| Navbar | `<ui-navbar>` | Navigation landmark with keyboard support |
| Skip Nav | `<lib-skip-nav>` | Skip-to-main-content link |
| Table | `<ui-table>` | Sortable data table with ARIA sort indicators |
| Tabs | `<ui-tabs>` / `<ui-tab>` | Tabbed interface, APG Tabs pattern |
| Toast | `<ui-toast>` | Live region announcements for notifications |

---

## Getting Started

### Prerequisites

- Node.js 20+
- npm 10+

### Install

```bash
npm install
```

### Run the sandbox app

```bash
ng serve
# or
npm start
```

Open `http://localhost:4200` — the accessibility demo screen renders all components on a single page, making manual screen reader testing straightforward.

### Launch Storybook

```bash
npm run storybook
# Opens at http://localhost:6006
```

Each component has a story with controls and the built-in a11y addon runs axe-core checks in the browser.

---

## Development Commands

| Command | Description |
|---------|-------------|
| `ng serve` | Start the sandbox app |
| `ng build` | Build the sandbox app |
| `ng build ui-components` | Build the library for distribution |
| `ng test` | Run sandbox tests (Vitest) |
| `ng test ui-components` | Run library tests |
| `npm run test:all` | Run all tests |
| `ng lint` | Run ESLint with Angular and a11y rules |
| `npm run storybook` | Launch Storybook |

---

## Accessibility Approach

- **Semantic HTML first** — native elements are preferred over ARIA overrides
- **ARIA attributes** are applied via Angular's `[attr.aria-*]` binding (binds `null` to omit the attribute rather than render a false value)
- **Keyboard navigation** — all interactive components are operable without a mouse
- **Focus management** — modals trap focus; skip-nav allows bypassing repetitive navigation
- **Live regions** — `<ui-toast>` uses `role="alert"` / `aria-live` for dynamic announcements
- **Color contrast** — WCAG AA contrast ratios enforced in component styles

### Automated checks

| Tool | When it runs |
|------|-------------|
| ESLint (`angular-eslint` a11y rules) | `ng lint` — catches template-level issues at development time |
| axe-core | Unit tests and Storybook a11y addon |
| pa11y / pa11y-ci | CI — full-page WCAG 2.1 audit against the running app |

---

## Project Structure

```
accesible-component-library/
├── angular.json                  # Angular CLI workspace config
├── eslint.config.js              # ESLint flat config (angular-eslint + a11y rules)
├── package.json
├── KT.md                         # Knowledge transfer document
├── projects/
│   └── ui-components/            # Publishable library
│       ├── src/
│       │   ├── public-api.ts     # Library exports
│       │   └── lib/
│       │       ├── components/   # All UI components
│       │       └── directives/   # Shared directives (e.g. arrow-nav)
│       └── ng-package.json
└── src/                          # Sandbox application
    ├── app/
    │   ├── pages/
    │   │   └── accessibility-demo/  # All-components demo screen
    │   └── stories/                 # Storybook stories
    └── index.html
```

---

## Publishing the Library

Build and publish to npm:

```bash
ng build ui-components
cd dist/ui-components
npm publish
```

---

## Further Reading

- [KT.md](KT.md) — in-depth knowledge transfer covering ARIA patterns, keyboard interactions, focus management, CVA integration, and screen reader testing workflows
- [WAI-ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/)
- [Angular ESLint](https://github.com/angular-eslint/angular-eslint)
- [axe-core](https://github.com/dequelabs/axe-core)
