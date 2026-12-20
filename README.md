# pixel-css

A framework-agnostic CSS library with a pixel-art aesthetic.

## Demo

Find a demo with code examples <a href="https://yawnwest.github.io/pixel-css/">here</a>.

## Installation

```bash
npm install @yawnwest/pixel-css
```

## Usage

Import the JS entry point to get CSS and touch support bundled together:

```js
import '@yawnwest/pixel-css'
```

Or import only the stylesheet if you don't need touch support:

```js
import '@yawnwest/pixel-css/style.css'
```

Or load it directly via CDN — no build step required:

```html
<link rel="stylesheet" href="https://unpkg.com/@yawnwest/pixel-css/dist/style.css" />
```

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@yawnwest/pixel-css/dist/style.css" />
```

This gives you the CSS reset, component styles, and the pixel-art theme tokens.

## Features

- **Design tokens** — semantic color palette, typography scale, spacing, and transitions via CSS custom properties
- **Accessible colors** — all text colors reach WCAG AA (4.5:1) in light and dark mode
- **Easy to override** — all styles live in cascade layers, so your own CSS always wins
- **CSS reset** — minimal cross-browser reset with pixelated image rendering
- **Typography** — headings, paragraphs, links, and code using Press Start 2P
- **Dark mode** — automatic via the system setting, or manual via `data-theme="dark"` / `data-theme="light"`, also on single elements
- **Buttons** — press animation with instant touch feedback on mobile via a small JS module
- **Size-constrained** — CSS bundle capped at 18 KB (brotli)

## Dark mode

Dark mode activates automatically based on the user's system preference. You can also control it manually,
for the whole page or for a single element:

```html
<html data-theme="dark">
  …
</html>

<section data-theme="light">…</section>
```

An element with `data-theme` gets the theme's background and text color, so it reads well on its
own. The library sets `color-scheme`, so native controls such as date pickers and select menus
follow the theme too.

## Customizing

All rules live in cascade layers (`pixel-css.reset`, `pixel-css.theme`, `pixel-css.base`, `pixel-css.components`).
Your own unlayered CSS always wins, whatever its specificity:

```css
/* overrides .btn without !important or extra selectors */
button {
  padding: 0.5rem;
}
```

Colors are CSS custom properties. Fills and borders use `--color-primary`, `--color-success`, `--color-warning`,
`--color-destructive` and `--color-neutral`; text uses the `*-text` variants (`--color-primary-text`, …,
`--color-muted-text`), which are darker in light mode for readable contrast. To change a color:

```css
:root {
  --color-primary: #e40058;
  --color-primary-text: light-dark(#a8004a, #f878b0);
}
```

## Browser support

Current versions of Chrome, Edge, Firefox and Safari: Chrome/Edge 123+, Firefox 120+, Safari 17.5+ (needed for
`light-dark()`).

## Content Security Policy

The font and the custom cursors are inlined into `style.css` as `data:` URIs. If your site sends a
Content Security Policy, allow them:

```
font-src 'self' data:; img-src 'self' data:
```

## Development

```bash
pnpm install
pnpm dev          # Start demo at http://localhost:5173/pixel-css/
pnpm serve        # Start demo accessible on the local network (for mobile testing)
pnpm build        # Build the library
pnpm test         # Run unit tests
pnpm typecheck    # Type-check
pnpm lint         # Lint (ESLint + Stylelint)
pnpm format       # Format
pnpm size         # Check bundle size
```

## Releasing

Releases are published from GitHub releases:

1. On GitHub, go to **Releases → Draft a new release**.
2. Create a new tag `vX.Y.Z` on `main`. Below 1.0, a breaking change bumps the minor version
   (`v0.7.0`); everything else bumps the patch version (`v0.6.1`).
3. Click **Generate release notes**, then edit them into a short summary. Put breaking changes
   first.
4. Click **Publish release**.

The [publish workflow](.github/workflows/publish.yml) then checks that the tag is `vX.Y.Z` on
`main`, runs all checks, takes the version from the tag and publishes to npm with provenance.
If the tag is wrong, it stops before publishing; delete the release and tag and create them
again. A release marked as **pre-release** (e.g. `v0.7.0-beta.1`) is published under the npm
tag `next` instead of `latest`.

`package.json` keeps the placeholder version `0.0.0-development` on purpose: the real version
only exists in the tag, so it never needs to be bumped by hand.

## Changelog

See [GitHub Releases](https://github.com/yawnwest/pixel-css/releases).

## License

MIT © yawn west

The bundled font [Press Start 2P](https://fonts.google.com/specimen/Press+Start+2P) is © 2012 The
Press Start 2P Project Authors and licensed under the SIL Open Font License 1.1 (see
[LICENSE-FONT](LICENSE-FONT)).
