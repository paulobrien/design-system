# Changelog

## 0.1.0 (unreleased)

- Add PageHeader, EmptyState, ConfirmDialog and StatCard with props types and stories. ConfirmDialog supports async actions and retry. StatCard uses the shared panel roles.
- Add four gallery views, screen recipes, AI acceptance guidance and Vitest interaction and accessibility tests.

- Introduce Slate & Navy tokens, light and dark themes and Tailwind v4 mappings.
- Add Corporate and Fun themes (`data-theme="corporate" | "fun"`, plus `dark` class) sharing semantic tokens, with navigation, panel and accent roles. Corporate is the default; legacy light/dark selectors still work. Visual change: default secondary and ring now follow the Corporate brass direction; display type is sans-serif in both themes.
- Breaking visual change for Fun. Both modes now share Corporate’s navy navigation, slate neutrals and status colours. Fun adds saturated navy actions, brass gold, a cream or deep navy canvas, tinted panels, pill controls, 20px radii and soft navy-tinted shadows. Component APIs and Corporate visuals are unchanged.
- Add Button and Input with React 19 types and scoped styles.
- Add IconButton, Field, Label, Textarea, Select, Checkbox, Switch and RadioGroup with accessible form examples.
- Add Card, Badge, Separator, Table, Tabs, Alert, Dialog, DropdownMenu, Tooltip, Spinner, Skeleton and Toast with scoped styles and stories in both modes of Corporate and Fun.
- Add foundation and component stories, setup instructions and design guidance.
