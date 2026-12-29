# Corporate foundations

These values describe the default Corporate theme. See [themes](themes.md) for Fun and the shared colour roles.

`src/styles/tokens.css` defines internal reference values and public semantic roles. Use the latter with the `--pds-` prefix. Colours in Storybook shows the full set.

| Role               | Light   | Dark    |
| ------------------ | ------- | ------- |
| background         | #F8FAFC | #0B1526 |
| surface            | #FFFFFF | #0F1B2D |
| surface-raised     | #FFFFFF | #162E4B |
| foreground         | #0F172A | #F1F5F9 |
| muted-foreground   | #475569 | #CBD5E1 |
| secondary          | #F5E8D4 | #48351F |
| border             | #E2E8F0 | #334155 |
| input-border       | #64748B | #94A3B8 |
| ring               | #86531C | #EFC382 |
| primary            | #1E3A5F | #A6CBF5 |
| primary-foreground | #FFFFFF | #0B1526 |

Deep navy separates the main action from brass supporting actions. The lighter blue in dark mode keeps the action distinct from raised surfaces. Use muted-foreground for secondary text and input-border for boundaries needed to recognise a field. Reserve border for decorative separation.

## Contrast

Ratios calculated from the sRGB hex values using WCAG relative luminance, (lighter + 0.05) / (darker + 0.05), rounded to two decimals. Targets are 4.5:1 for normal text and 3:1 for meaningful boundaries. These checks cover the listed pairs only.

| Foreground on background             |   Light |    Dark |
| ------------------------------------ | ------: | ------: |
| foreground on background             | 17.06:1 | 16.68:1 |
| foreground on surface                | 17.85:1 | 15.78:1 |
| muted-foreground on background       |  7.24:1 | 12.30:1 |
| muted-foreground on surface          |  7.58:1 | 11.64:1 |
| primary-foreground on primary        | 11.50:1 | 10.86:1 |
| primary-foreground on primary-hover  | 13.76:1 | 13.12:1 |
| primary-foreground on primary-active | 17.28:1 |  8.23:1 |
| danger-foreground on danger          |  6.47:1 |  9.63:1 |
| input-border on surface              |  4.76:1 |  6.74:1 |
| ring on background                   |  6.14:1 | 11.13:1 |

## Type and geometry

Use `font: var(--pds-type-body)` for body copy. The system sans stack follows the OS. Technical values use `--pds-font-mono`. Apply tabular numbers to comparable figures. Dimensions below assume a 16px root and scale in rem.

| Type suffix | Size / line height in px | Weight |
| ----------- | ------------------------ | ------ |
| page        | 36 / 43.2                | 700    |
| section     | 18 / 26                  | 600    |
| card        | 16 / 24                  | 600    |
| body        | 14 / 20                  | 400    |
| label       | 14 / 20                  | 500    |
| secondary   | 13 / 18                  | 400    |
| caption     | 12 / 16                  | 400    |
| metric      | 32 / 40                  | 600    |

- Multiply the `--pds-space-` suffix (1, 2, 3, 4, 6, 8, 12, 16) by 4px. Start at 8px within groups, 16px between controls and 24px between sections.
- Minimum control heights are 32, 36 and 44px for sm, md and lg. With a coarse pointer, a small button responds to touch over 44px of height without looking bigger, so leave space between rows of them. Input text is 16px there, which stops iOS from zooming in.
- Radius xs is 4px in both themes, for shapes that must not become pills: checkboxes, inline code and bars.
- Radius sm, control, tile, card and panel map to 4, 4, 4, 8 and 12px. Tile is for small filled shapes such as IconTile, and is 10px in Fun. Reserve pill for fully rounded shapes.
- The breakpoint between phone and desktop is a viewport of 48rem, 768px. Below it, use BottomNav, one column and 16px page padding. From it, use SideNav, columns and 24–32px. Write `@media (min-width: 48rem)`, or `md:` in Tailwind, which is the same width. Media queries cannot read custom properties, so there is no token for it. Touch is a separate question, for `pointer: coarse`.
- Card padding is 16px. Card size="lg" has 24px from the 48rem breakpoint, for lists and mixed content.
- Scroll areas, dialogs, menus and text areas have a thin scroll bar in `--pds-scrollbar`, or `--pds-scrollbar-hover` while in use.
- Subtle shadows separate nearby surfaces. Floating shadows indicate raised content.
- Fast and normal motion use 120 and 200ms. Reduced motion sets both to zero and stops loader rotation.
- In forced colours, the current tab and filter, a pressed IconButton and the menu item with focus use the system highlight.
