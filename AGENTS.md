# Working on @paul/ui

- Read DESIGN.md, docs/component-index.md and the affected source and stories before editing. Keep this a single root npm package. Keep primitives in src/components and shared patterns in src/patterns. Read docs/themes.md and docs/ai-guide.md for screen work.
- Follow the rule of two. Prefer native semantics, Radix for interaction complexity and small shadcn-style implementations. Justify new dependencies. React and React DOM remain external peers.
- Use lowercase component directories, PascalCase named exports and colocated stories. Keep src/internal private. Maintain explicit exports and update the component index, usage examples and changelog with API changes. Flag breaking visual changes too.
- Change colour references in src/styles/tokens.css. Keep semantic roles aligned in both themes and tailwind.css. Check contrast, keyboard focus, reduced motion, accessible names and disabled behaviour.
- Use npm. Keep the lockfile when generated. Run npm run format:check, npm run lint, npm run typecheck, npm run build, npm test and npm run build-storybook. Inspect both themes and check a local tarball in a clean consumer as described in docs/getting-started.md. Report any checks that could not run.
- Keep generated output out of Git. Leave publishing and visibility changes to an explicit release decision.
