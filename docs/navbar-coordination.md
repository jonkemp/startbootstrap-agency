# Proposal for collapsing the navbar when a modal opens

**Status** — Proposed only. The modal focus fix works independently.

## Problem

On a narrow screen, expand the navigation menu and change the URL fragment to
`#portfolioModal1` without clicking outside the menu. The modal opens while the
menu stays expanded. Both controllers then handle Escape. A portfolio click
usually hides the problem because the navbar already handles outside clicks.

## Proposed callback

Let `initNavbar()` return a function that calls its existing `setExpanded(false)`.
Return `undefined` if the required navbar markup is absent. Keep the wiring in
`src/main.ts` so neither controller imports the other.

```ts
const collapseNavbar = initNavbar();
initModals(collapseNavbar);
```

Give `initModals` an optional `onOpen?: () => void` parameter. Call
`onOpen?.()` inside its shared `open` function before showing the backdrop.
Use the same path for clicks, initial fragments, and later fragment changes.
Collapsing an already closed menu must leave it closed. Do not focus the
navbar toggler during this operation. The modal owns focus while open.

A single known recipient needs one callback. A shared event bus would add
registration and delivery code without removing a dependency between the
controllers. Revisit the choice if independent modules need to observe opens.

## Acceptance checks for a future implementation

- Expand the mobile menu, change the fragment, and verify that the menu closes,
  `aria-expanded` becomes false, and focus lands on the modal close button.
- Press Escape. Only the modal should react. The toggler should not steal focus.
- Verify normal portfolio clicks, direct fragment loads, and pages without a navbar.
- Confirm Escape still collapses an expanded menu when no modal is open.
