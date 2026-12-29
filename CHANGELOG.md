# Changelog

## 0.1.0 (unreleased)

- Add DropdownMenuRadioGroup and DropdownMenuRadioItem, for a choice in a menu. The current one has a tick.
- Add `pressed` to IconButton, for a button that turns something on and off. Visual change: an IconButton that already had `aria-pressed="true"` now looks pressed.
- Visual change: a Button with `aria-disabled="true"` now looks unavailable. It stays in the tab order.
- Labels in BottomNav stay on one line, and long ones are cut short instead of wrapping.
- Add recipes for display mode and for reordering, showing and hiding places. Document 48rem as the breakpoint between phone and desktop, and correct the contrast of primary on selected in Fun dark to 5.74:1.
- What is selected in Fun dark is lighter, because it had the same colour as menus and dialogs and could not be seen there.
- Add SideNav and BottomNav, which use the navigation colours that were there already. SideNav folds to icons, and its links can count what needs someone.
- Add SegmentedControl for switching views, so that views no longer look like filters.
- Add ListRow and DetailPanel, for working down a list with the details of one thing beside it.
- Add Toolbar and `--pds-control-toolbar`. Its controls are 36px high in both themes with a mouse, and keep their full height for touch.
- Add `size="compact"` to PageHeader, with `--pds-type-page-compact`, for pages to work in. The default is unchanged.
- Add `size="lg"` and `size="xl"` to DialogContent. The default is unchanged.
- Add CardHeading, AttentionBanner, FilterGroup and Agenda patterns, and IconTile and ScrollArea components, from their first use in a personal dashboard.
- Add teal, violet and pink category colours and a neutral tone. Badge accepts them as variants. They tell groups apart without borrowing status colours.
- Add `size="lg"` to Card, with 24px padding on wide screens. The default is unchanged.
- Add `--pds-radius-xs`, 4px in both themes, for small shapes that must not become pills.
- Small buttons have a 44px high touch area with a coarse pointer, and input text is 16px there.
- Filters can be links between views, with `aria-current`.
- Links styled as buttons now have hover and active states. The current tab, filter and menu item stay visible in forced colours.
- Add `--pds-radius-tile` for small filled shapes, and scrollbar colours. Visual change: dialogs, menus and text areas now have thin scroll bars.

- Add PageHeader, EmptyState, ConfirmDialog and StatCard with props types and stories. ConfirmDialog supports async actions and retry. StatCard uses the shared panel roles.
- Add four gallery views, screen recipes, AI acceptance guidance and Vitest interaction and accessibility tests.

- Introduce Slate & Navy tokens, light and dark themes and Tailwind v4 mappings.
- Add Corporate and Fun themes (`data-theme="corporate" | "fun"`, plus `dark` class) sharing semantic tokens, with navigation, panel and accent roles. Corporate is the default; legacy light/dark selectors still work. Visual change: default secondary and ring now follow the Corporate brass direction; display type is sans-serif in both themes.
- Breaking visual change for Fun. Both modes now share Corporate’s navy navigation, slate neutrals and status colours. Fun adds saturated navy actions, brass gold, a cream or deep navy canvas, tinted panels, pill controls, 20px radii and soft navy-tinted shadows. Component APIs and Corporate visuals are unchanged.
- Add Button and Input with React 19 types and scoped styles.
- Add IconButton, Field, Label, Textarea, Select, Checkbox, Switch and RadioGroup with accessible form examples.
- Add Card, Badge, Separator, Table, Tabs, Alert, Dialog, DropdownMenu, Tooltip, Spinner, Skeleton and Toast with scoped styles and stories in both modes of Corporate and Fun.
- Add foundation and component stories, setup instructions and design guidance.
