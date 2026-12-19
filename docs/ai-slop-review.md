# Slate & Navy visual self-review

I reviewed the customer list, the foundation stories, the two token themes and their Tailwind mappings by hand. I checked the compiled CSS and server-rendered sample markup. Chromium required a managed WebGL policy unavailable in this environment, so visual inspection and keyboard testing in a browser remain open.

## Findings and fixes

- The spacing bars followed labels of different lengths. That made the smaller steps hard to compare. A shared grid now lines up their starting edges and reserves room for the 64px bar.
- The radius examples stretched across the panel. The pill in particular looked like a large action. Each shape now fits its token label. Shadow examples retain equal surface widths so the two elevations can be compared.
- The typography example used “yesterday” without a reference date. It now uses the same UK date style as the ledger.
- The default preview halved the desktop workspace and repeated its heading. Each sample now occupies one canvas. The existing controls and foundations still show both themes together.
- Native table headers can centre by default. The ledger explicitly aligns text left and balances right, using tabular figures. It groups totals in one divided row and uses one border around the directory. Neither surface casts a shadow.

## Decisions kept

The token set already uses slate neutrals, navy actions and a lighter blue action in dark mode. I found no decorative gradients, purple or indigo accents, translucent glass panels, stock hero layouts, emoji icons or filler paragraphs. The 24px title and 28px totals fit the existing type roles. No token values needed changing.

The sample uses Lucide icons with text labels. The search hint describes searchable fields and the visible label remains after typing. Names, invoice dates and balances are fictional. Totals cover all 16 accounts, while search, status filters and CSV export apply to matching rows across both pages. Only Customers has a destination in the sidebar.

The full semantic palette remains useful in Foundations. In the table, only overdue invoices need a warning. Open balances use the existing navy selection treatment and settled accounts use neutral slate. Each badge spells out its status. The table and badges stay local to the story.

## Contrast and interaction checks

Calculated from the theme references using the relative luminance method in [Foundations](foundations.md).

| Pair                                |   Light |    Dark |
| ----------------------------------- | ------: | ------: |
| Settled · foreground on muted       | 16.30:1 | 13.35:1 |
| Open · primary on selected          | 10.57:1 |  8.73:1 |
| Overdue · warning on warning-subtle |  6.84:1 | 10.39:1 |
| Focus ring on surface               |  6.70:1 |  9.58:1 |
| Disabled text on disabled fill      |  6.92:1 |  9.85:1 |

The sample uses native buttons, a labelled search field, pressed states, scoped table headers and a live result count. Pagination disables unavailable directions and export disables on an empty result. The sidebar link has a visible focus outline. The sample adds no motion and inherits the controls’ reduced-motion rules.
