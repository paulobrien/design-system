# Getting started

Install the local tarball in a React 19 and React DOM 19 app as described in the [README](../README.md). Use a modern browser with CSS layers and color-mix support. Import `@paul/ui/styles.css` once. The app owns its reset and page styles.

```css
body {
  background: var(--pds-background);
  color: var(--pds-foreground);
  font: var(--pds-type-body);
}
```

For a Tailwind v4 app, place these imports in the global Tailwind entry instead of separately importing styles in JavaScript.

```css
@layer theme, base, components, utilities;
@import 'tailwindcss';
@import '@paul/ui/styles.css';
@import '@paul/ui/tailwind.css';
```

Tokens live in theme. PDS emits scoped component selectors in components without a base reset. Application utilities win over components. Unlayered author rules win over layered rules, so put broad element defaults in base. No dependency scan is needed. Try `className="bg-surface text-foreground border border-border rounded-card p-6"` on an application section.

For plain HTML or a tokens-only integration, load `@paul/ui/tokens.css` in place of styles. The optional Tailwind file maps roles and the spacing unit to utilities during compilation.

## Theme preference

Corporate light is the default. Set `data-theme="corporate"` or `data-theme="fun"` on the document root so portals inherit the theme. Toggle the `dark` class independently on that same element. Run this application code in the head before first paint. Call applyTheme again after saving a new preference.

```html
<script>
  const darkMode = window.matchMedia('(prefers-color-scheme: dark)')
  function applyTheme() {
    let preference = 'system'
    try {
      preference = localStorage.getItem('theme') || 'system'
    } catch {
      // Storage may be unavailable. Keep following the OS.
    }
    const dark = preference === 'dark' || (preference === 'system' && darkMode.matches)
    document.documentElement.classList.toggle('dark', dark)
  }
  applyTheme()
  darkMode.addEventListener('change', applyTheme)
</script>
```

## Consumer check

Build and pack locally. Install the tarball into a clean Vite app and render the README example. Check both themes in light and dark, tab focus, native search submission and the production build. Confirm the CSS resolves without scanning node_modules and that the app supplies a single React runtime.
