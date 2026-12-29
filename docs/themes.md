# Themes: Corporate and Fun

Corporate and Fun use one navy, brass and slate palette. Choose a theme
per application or surface and keep it consistent across controls.

## Shared DNA

Both themes anchor navigation in deep navy (`#0E2037`) with cream text
(`#FFF9EC`), slate supporting text and brass accents. Navy signals the
primary action, brass draws attention and slate separates content.
The cream background in Fun light comes from the same warm end of the
brass scale as Corporate’s secondary fill.

Both use the system sans-serif stack for display, labels and body text,
4px spacing increments, Lucide icons and the same component anatomy.
The same semantic tokens drive both themes. Status colours stay consistent
and always appear alongside text.

## Switching

Set `data-theme` on a root element and add the `dark` class for dark mode:

| Theme     | Light root                      | Dark root                                    |
| --------- | ------------------------------- | -------------------------------------------- |
| Corporate | `<html data-theme="corporate">` | `<html data-theme="corporate" class="dark">` |
| Fun       | `<html data-theme="fun">`       | `<html data-theme="fun" class="dark">`       |

Corporate is the default when no `data-theme` is set. The older
`data-theme="light"` / `data-theme="dark"` selectors still work and map to
Corporate. The application owns storing the user's theme and mode preference.
PDS only defines what each combination looks like.

## Corporate

For work tools, use restrained navy actions, brass focus rings, plain
surfaces and fine rules. The current page uses light brass (`#EFC382`)
on slate navy (`#25374B`) in both modes. Compact uppercase section
headings, 36px standard controls, 4px control radii and 8px cards keep
dense layouts easy to scan.

## Fun

For personal dashboards, turn up the saturation. The primary lifts
Corporate navy-700 (`#1E3A5F`) from about 52% to 80% HSL saturation
and 25% to 41% lightness while keeping the hue near 215°. Bright brass
gold carries through from secondary actions to the current navigation item.

| Fun role             | Light   | Dark    |
| -------------------- | ------- | ------- |
| background           | #FFF9EC | #0B1526 |
| foreground           | #0E2037 | #FFF9EC |
| muted-foreground     | #475569 | #CBD5E1 |
| surface              | #FFFFFF | #0F1B2D |
| primary              | #1558BD | #86BAFF |
| primary-foreground   | #FFFFFF | #0B1526 |
| primary-hover        | #10499F | #C5DDF9 |
| primary-active       | #103B7C | #82B2E6 |
| secondary            | #F2C14E | #F2C14E |
| secondary-foreground | #0E2037 | #0E2037 |
| selected             | #DCEAFF | #1E3A5F |
| navigation-selected  | #1E3A5F | #1E3A5F |
| navigation-accent    | #F2C14E | #F2C14E |
| panel                | #DCEAFF | #1E3A5F |
| panel-emphasis       | #E2E8F0 | #25374B |
| panel-attention      | #FFE6AD | #48351F |

Use the navy, slate-blue and brass panels to group related metrics.
Pair large, tightly tracked titles and sentence-case headings with
44px pill controls and 20px card radii. Shadows are soft and
navy-tinted, a touch deeper than Corporate's. Keep accents static
and clear of the focus ring.

## Category colours

Teal, violet and pink are the same in both themes. Each has a `-subtle` fill,
as in `--pds-category-teal` on `--pds-category-teal-subtle`. Use them, or
neutral, for groups such as Home and Work. Status colours keep one meaning.
Some people cannot tell these hues apart, so always show the group's name.

| Foreground on its subtle fill |  Light |   Dark |
| ----------------------------- | -----: | -----: |
| category-teal                 | 4.94:1 | 7.15:1 |
| category-violet               | 6.14:1 | 6.89:1 |
| category-pink                 | 5.20:1 | 6.52:1 |
| neutral                       | 6.92:1 | 9.85:1 |

## Shared rules

- Pair tokens as documented in [foundations](foundations.md): background with
  foreground, primary with primary-foreground, status fills with their
  foregrounds, `panel*` tints with foreground.
- Navigation uses `--pds-navigation`, `--pds-navigation-foreground`,
  `--pds-navigation-muted`, `--pds-navigation-selected` and
  `--pds-navigation-accent` in both themes, so a sidebar recipe works
  unchanged.
- Never hard-code a theme's hex values in an application. If a role is
  missing, add the semantic token to both themes in `src/styles/tokens.css`.
- Status colour is always paired with text, in both themes.
- Give a selected item on a panel a border, a tick or text as well. In Fun
  `selected` and `panel` are the same colour, `#1E3A5F` in dark and `#DCEAFF`
  in light, so the fill alone cannot be seen there.

## Contrast

Ratios calculated from the sRGB hex values using WCAG relative luminance,
rounded to two decimals. All listed pairs pass AA for normal text (4.5:1).
These checks cover the listed pairs only.

| Foreground on background                 | Corporate light | Corporate dark | Fun light | Fun dark |
| ---------------------------------------- | --------------: | -------------: | --------: | -------: |
| foreground on background                 |         17.06:1 |        16.68:1 |   15.63:1 |  17.41:1 |
| muted-foreground on surface              |          7.58:1 |        11.64:1 |    7.58:1 |  11.64:1 |
| primary-foreground on primary            |         11.50:1 |        10.86:1 |    6.64:1 |   9.12:1 |
| secondary-foreground on secondary        |          8.10:1 |         8.56:1 |    9.77:1 |   9.77:1 |
| navigation-foreground on navigation      |         15.63:1 |        15.63:1 |   15.63:1 |  15.63:1 |
| foreground on panel                      |         17.85:1 |        15.78:1 |   13.48:1 |  10.96:1 |
| foreground on panel-emphasis             |         17.85:1 |        15.78:1 |   13.30:1 |  11.59:1 |
| foreground on panel-attention            |         17.85:1 |        15.78:1 |   13.41:1 |  11.09:1 |
| warning on warning-subtle                |          6.84:1 |        10.39:1 |    6.84:1 |  10.39:1 |
| success on success-subtle                |          4.79:1 |        10.62:1 |    4.79:1 |  10.62:1 |
| danger on danger-subtle                  |          5.91:1 |         8.51:1 |    5.91:1 |   8.51:1 |
| info on info-subtle                      |          6.16:1 |         8.15:1 |    6.16:1 |   8.15:1 |
| primary on selected                      |         10.57:1 |         8.73:1 |    5.46:1 |   5.74:1 |
| navigation-accent on navigation-selected |          7.41:1 |         7.41:1 |    6.85:1 |   6.85:1 |
| navigation-muted on navigation           |         10.07:1 |        10.07:1 |   10.07:1 |  10.07:1 |
| disabled-foreground on disabled          |          6.92:1 |         9.85:1 |    6.92:1 |   9.85:1 |
