# Paul Design System

**v1 scope is complete locally.** The single npm package `@paul/ui` remains private and unpublished at 0.1.0. It includes foundations, 24 primitive families and eight shared patterns for React 19. Applications own routing, data, validation and theme preferences.

## Themes

Choose Corporate for compact work tools or Fun for more spacious personal screens. Both use navy, brass and system sans-serif type. Set `data-theme="corporate"` (default) or `data-theme="fun"` on the document root. Add the `dark` class for dark mode. See [Themes](docs/themes.md), [recipes](docs/recipes.md) and the [AI guide](docs/ai-guide.md).

## Local development

Use Node 24 and npm 10. Run from the repository root.

```sh
npm install
npm run storybook
```

Open [Storybook](http://localhost:6006). Component and pattern stories show four specimens together. For full-page screenshots use these IDs with [the gallery iframe](http://localhost:6006/iframe.html?id=gallery--corporate-light&viewMode=story) at 1440px wide.

| Theme           | Gallery                    | Customer list             |
| --------------- | -------------------------- | ------------------------- |
| Corporate light | `gallery--corporate-light` | `sample--corporate-light` |
| Corporate dark  | `gallery--corporate-dark`  | `sample--corporate-dark`  |
| Fun light       | `gallery--fun-light`       | `sample--fun-light`       |
| Fun dark        | `gallery--fun-dark`        | `sample--fun-dark`        |

| Command                                   | Purpose                                               |
| ----------------------------------------- | ----------------------------------------------------- |
| `npm test` / `npm run test:watch`         | Run Vitest once or watch for changes                  |
| `npm run build`                           | Build ESM, declarations and three CSS files into dist |
| `npm run typecheck`                       | Check source, stories and TypeScript configs          |
| `npm run lint`                            | Run ESLint with zero warnings allowed                 |
| `npm run format` / `npm run format:check` | Write or check Prettier formatting                    |
| `npm run storybook`                       | Start local Storybook on port 6006                    |
| `npm run build-storybook`                 | Build the static catalogue in storybook-static        |

## Use in a React 19 app

Run `npm run build` and then `npm pack` here. In the consumer run
`npm install /path/to/paul-ui-0.1.0.tgz`. Supply React 19 and React DOM 19 as peers. Import compiled CSS once at startup. For Tailwind v4 use the [global CSS entry](docs/getting-started.md) instead.

```tsx
import '@paul/ui/styles.css'
import { Button, Input } from '@paul/ui'

export function CustomerSearch() {
  return (
    <form action="/customers" method="get">
      <label>
        Customer name
        <Input name="q" type="search" />
      </label>
      <Button type="submit">Find customers</Button>
    </form>
  )
}
```

| Import                  | Package file                      | Contents                                                |
| ----------------------- | --------------------------------- | ------------------------------------------------------- |
| `@paul/ui`              | dist/index.js and dist/index.d.ts | Components and props in the component index             |
| `@paul/ui/styles.css`   | dist/styles.css                   | Compiled controls, tokens and themes without Preflight  |
| `@paul/ui/tokens.css`   | dist/tokens.css                   | Standalone variables and themes                         |
| `@paul/ui/tailwind.css` | dist/tailwind.css                 | Optional Tailwind v4 mapping, requires styles or tokens |
| `@paul/ui/docs/*`       | docs/*                            | Versioned Markdown files for on-disk reading            |

Read [Getting started](docs/getting-started.md) for layers and theme setup, [Foundations](docs/foundations.md) for contrast, [Component index](docs/component-index.md) for APIs and [DESIGN.md](DESIGN.md) for design rules.

## Before distribution

The package is private. Paul needs to choose the licence and holder, repository and registry visibility, confirm scope ownership and identify a pilot application to validate React 19 and modern browser support. No licence has been selected.
