# Westmere identity studies

Compare **Samples / Flair variants** with **Sample** at 1440 × 900. Each story uses the same interactive customer screen, fullscreen layout and explicit light or dark preview theme. All overrides live in `src/samples/flair-variants.css`. The typefaces below are production suggestions. The stories use the local families directly, with Noto Sans for body text and controls throughout.

## A · Navy & Brass

**Recommended for “individual but professional”.** The book mark, current page and outstanding balance share one warm accent. It gives the ledger a recognisable signature while keeping warning colour exclusive to overdue badges. The restrained table and familiar controls make this the smallest change to Slate & Navy.

- The sidebar stays #0E2037 with #EFC382 on #25374B for the current page. Fine brass rules and diamond dividers pick up the outstanding figure. Brass shifts from #86531C on white to #EFC382 on #0F1B2D. The page retains #F8FAFC and #0B1526.
- Pair Fraunces with Inter in production. Noto Serif Display gives the title, wordmark and figures a high-contrast stroke locally.
- For adoption, scope inverse navigation roles to the sidebar. Map brass to emphasis, focus and selected controls, and update page, section and metric type. Keep the divider ornament in the sample layout.

## B · Editorial

- Warm paper #FAF8F1 and ink #272622 reverse to #22221F and #F6F0DF. Secondary ink is #605D54 or #C9C4B7. Oxblood #883728 becomes salmon #FFAB92. A double rule anchors the figures. Flush edges, spaced capitals and short strokes beside status labels keep the table open.
- Use Source Serif 4 with IBM Plex Sans in production. Local Noto Serif sets the italic heading, regular figures and semibold company names.
- Map background and surface to the same paper, update primary and focus together, and square the control and card radii. Keep the wider gutters, rules and typographic badges in the directory recipe. Check other forms before applying the square controls globally.

## C · Rich Navy

- A #081E32 sidebar sits beside a #102B43 or #061524 frame. The table uses #FFFCF5 with #122E42 text or #10283C with #FFF8E9 text. Clipped double arcs repeat on #204666, #14505B and #283E53 panels. Linen #FFF5DF, mint #94E2CD and peach #FFBA99 distinguish the figures.
- Use IBM Plex Sans with Inter in production. Local DejaVu Sans Bold gives the headings and figures broad, closely spaced forms.
- Separate shell, panel and table surface roles. Pair each with its own foreground and focus colour. Map open, overdue and settled to blue, terracotta and teal pairs. Increase card and control radii to 14px and 8px. Keep the arcs local to the summary.

## Contrast

Calculated WCAG relative luminance ratios for default text on its own background. Each cell gives light / dark, relative to 1. Editorial uses the paper itself behind status text.

| Direction    | Table body    | Outstanding   | Open          | Overdue      | Settled       |
| ------------ | ------------- | ------------- | ------------- | ------------ | ------------- |
| Navy & Brass | 17.85 / 15.78 | 6.43 / 10.53  | 10.57 / 8.73  | 6.84 / 10.39 | 16.30 / 13.35 |
| Editorial    | 14.25 / 14.01 | 14.25 / 14.01 | 14.25 / 14.01 | 7.53 / 8.73  | 6.19 / 9.16   |
| Rich Navy    | 13.71 / 14.28 | 6.02 / 6.02   | 7.41 / 7.34   | 6.21 / 7.02  | 6.93 / 7.85   |

None of these studies changes the package API. Adopting one globally would be a visual change. Update the shared token roles and Tailwind mappings together, then review both themes across Button, Input and consuming layouts.
