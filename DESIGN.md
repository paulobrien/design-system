# Paul Design System rules

**Corporate** and **Fun** share navy, brass and slate, deep navy navigation and system sans-serif type. Corporate uses restrained colours and compact controls for work tools. Fun uses saturated navy, bright brass, cream and tinted panels with generous pill controls for personal pages. See [themes](docs/themes.md). Choose a theme per application or surface, never per component. Keep controls recognisable, labels explicit and page structure easy to scan in both. Use one primary action per group. Keep domain models, permissions, network handling, validation and preference storage in the application.

## Start with the installed version

Human and AI contributors should read the consuming application's instructions, then `node_modules/@paul/ui/DESIGN.md` and the installed [component index](docs/component-index.md). Verify supported props against the declarations. Use named exports from `@paul/ui` and load styles once. Use current examples from the installed package. Flag gaps explicitly and keep unproven compositions local.

## Choose the control

- Use Button for actions and native links for navigation. Label actions with a verb and object. Use primary for the main action, secondary for supporting actions, outline for alternatives, ghost for low emphasis and destructive for consequential removal.
- Default to md. Use sm for tight groups and lg for larger targets. Set type="submit" intentionally. Reflect pending requests with loading and a meaningful label. Prevent duplicate work in application logic.
- Use Input for single-line entry with an appropriate native type and a visible label. Preserve autocomplete and keyboard behaviour. Associate textual errors using aria-describedby and set invalid. Use Field for labels, descriptions and errors on Input, Textarea and Select.
- Use DropdownMenuRadioGroup for a few choices that need no room of their own, such as a sort order, and Select in a form. Use IconButton with `pressed` for one thing that is on or off in a toolbar, and Switch in settings.
- Give icon-only actions an accessible name. Keep decorative Lucide icons hidden from assistive technology. Preserve visible focus, reading order and keyboard access. Pair status colours with text. Design asynchronous views for loading, empty, failure and success.

## Compose a screen

Start with PageHeader for the single page heading and its actions. Keep titles plain, without decorative marks or slanted underlines. Use EmptyState with a next step when a query succeeds without results. Give a card that holds a list a CardHeading, with an icon and count if they help, and use Card size="lg". Use at most one AttentionBanner, near the top. Use FilterGroup to narrow content that stays on the page, SegmentedControl to switch between views of the same things and Tabs to switch panels. Pair StatCard values with a named comparison period and direction in words. For irreversible actions use ConfirmDialog with an explicit verb and object, explain the consequence and return the action promise. Keep cancellation first in the focus order.

For an application with several pages, use SideNav, with PageHeader size="compact" and only that page's actions beside the title. Use BottomNav on a phone, which is any viewport below 48rem. Let working pages use the width of the window, and open the details of a chosen row beside its list in a DetailPanel instead of covering it.

See the [screen recipes](docs/recipes.md) and [acceptance checklist](docs/ai-guide.md).

## Use the foundations

Use [semantic tokens](docs/foundations.md). Pair background with foreground, surface with foreground and primary with primary-foreground. Use muted-foreground for supporting copy, border for separators, input-border for fields and ring for focus. Pair danger, success, warning and info fills with their matching foregrounds. Use the category colours (teal, violet, pink and neutral) to tell groups apart and keep status colours for status. Both need words beside them. Test both themes and reduced motion.

Use the body and label type roles, standard controls (36px Corporate, 44px Fun, 36px in a Toolbar used with a mouse) and 4px spacing increments. Start with 16px page padding on a phone and 24–32px on desktop, which starts at 48rem. Group related controls, constrain long forms and give data tables room. Right-align comparable numbers with tabular figures. Use soft shadows in both themes, slightly deeper in Fun. Keep playful accents static and clear of text and focus rings.

## Extend deliberately

Prefer PascalCase component names without a brand prefix. Use variant for treatment, size for scale, disabled for unavailable, loading for pending and invalid for validation failure. Preserve native props. Use open, defaultOpen and onOpenChange for disclosure controls. Use className for layout.

Apply the **rule of two**. While there is only one consuming application, its proven parts may be promoted at once. Promote a shared abstraction after two distinct application uses or when a foundational accessibility or consistency need justifies it. Document a recipe first when the API is uncertain.

Never invent exports, variants or props. Avoid deep imports, copied component forks, per-app shadcn generation, competing UI suites, arbitrary colour literals, internal selector overrides, decorative animation and removed focus indicators. Use Tailwind for application layout. Keep visual decisions in PDS.
