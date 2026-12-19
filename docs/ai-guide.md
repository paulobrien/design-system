# Building a screen with @paul/ui

Read the app instructions, installed [design rules](../DESIGN.md), [component index](component-index.md) and declarations first. Start from the closest [recipe](recipes.md). Identify the page task, main action, data states and keyboard path before choosing components.

## Do

- Import named exports from `@paul/ui`. Load compiled styles once as described in [Getting started](getting-started.md). Keep React and React DOM on version 19.
- Follow the existing theme. For a new workspace choose Corporate for dense tools or Fun for personal dashboards. Set `data-theme` to `corporate` or `fun` on the document and toggle `.dark` there. For locally themed surfaces route portals to a themed `container`.
- Use one PageHeader with a clear title and one primary action per group. Use EmptyState after a successful empty query, Alert for failures, ConfirmDialog for consequential actions and Toast for transient feedback.
- Use Tailwind v4 for layout, such as `grid gap-4 p-4 md:p-6`. Keep the 4px spacing scale and system sans-serif type. Use semantic utilities such as `bg-surface text-foreground` or the corresponding `--pds-surface` and `--pds-foreground` variables. Use foreground on panels and matching foreground roles on primary and status fills.
- Keep validation, persistence, navigation, permissions and request handling in the app. Describe a missing capability and compose existing controls locally before proposing a shared API.

## Avoid

- Invented props, deep imports, component forks, additional UI kits and selectors targeting component internals.
- Hex values, raw palette utilities, reference tokens, theme-specific text colours, custom fonts, ornamental title marks and diagonal or slanted underlines.
- Colour-only status, placeholder-only labels, hidden focus indicators and essential content available only on hover.

## Acceptance checklist

- [ ] Imports and props type-check against the installed package. Styles load once and the production build passes.
- [ ] Page heading, landmarks, form labels, action names and table headers describe the actual data. Icons are decorative or have an accessible name.
- [ ] Tab order, Space, Enter, arrows and Escape work where applicable. Dialogs restore focus. Pending and disabled controls prevent duplicate actions.
- [ ] Loading, empty, failed, successful and retry states are reachable. Field errors are associated with the input. Changes in metrics include text.
- [ ] Corporate and Fun in light and dark remain legible on narrow and wide screens. Portals inherit the theme. Verify normal text contrast of 4.5:1 and meaningful control boundaries of 3:1.
- [ ] Check visible keyboard focus, reduced motion and zoom in a browser. Run automated accessibility and interaction tests and report any unverified states.
