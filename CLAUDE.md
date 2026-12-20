# CLAUDE.md

Guidance for Claude Code and contributors working in this repository.

## Project

`@yawnwest/pixel-css` — a framework-agnostic CSS library with a pixel-art aesthetic, published to npm.

- `src/index.css` — entry stylesheet; imports reset, theme tokens, base styles and components
- `src/theme.css` — design tokens (colors, typography, spacing, pixel corners, motion), incl. dark mode
- `src/components/*.css` — components (button, card, panel, stack, text, form)
- `src/touch.ts` — small JS module for instant `:active` feedback on iOS (`.btn-pressing`)
- `src/index.ts` — JS entry: imports the CSS and the touch module
- `src/cursors/` — custom cursors (`.aseprite` sources + exported `.png`)
- `demo/` — demo site, deployed to GitHub Pages (`vite --mode demo`)
- `tests/` — Vitest tests (currently string checks against source and `dist/style.css`)

Build output (`dist/`, ESM only): `index.js`, `style.css`. The font (Press Start 2P via
`@fontsource`, woff2 only, declared in `src/font.css`) and cursor PNGs are inlined into `style.css` as data URIs.

## Commands

```bash
pnpm dev            # demo dev server on :5173
pnpm build          # library build -> dist/
pnpm test           # builds, then runs vitest
pnpm lint           # eslint
pnpm format:check   # prettier
pnpm size           # size-limit (25 kB brotli budget per file)
```

## Conventions

- Package manager: pnpm. Node version is pinned in `.nvmrc` (24, LTS); keep `@types/node` on
  the same major.
- TypeScript runs side by side: `typescript` is aliased to `@typescript/typescript6` (TS 6 API
  for typescript-eslint, which does not support TS 7 yet), `@typescript/native` is TS 7 and
  provides `tsc`. Drop the alias once typescript-eslint supports TS 7.
- size-limit uses `@size-limit/file` (brotli size of the shipped files). The bundling presets
  use Rolldown, which can no longer bundle CSS.
- Conventional Commits, enforced by commitlint via husky; lint-staged runs eslint/prettier on commit.
- Prettier: no semicolons, single quotes, trailing commas (es5), print width 100.
- Keep `CHANGELOG.md` updated under `[Unreleased]` for user-facing changes.
- Work on a feature branch, never directly on `main`.

## Roadmap: tooling modernization

Status from the review on 2026-12-20. Check items off as they land.

### 1. Package correctness (critical)

- [x] Guard `src/touch.ts` against SSR (`typeof document !== 'undefined'`)
- [x] Drop the CJS build — package is ESM only
- [x] Add `pnpm typecheck` (`tsc`, `noEmit`) to CI; covers `src`, `demo`, `tests`, configs
- [x] Add `engines`, `main`, `./package.json` export and a `git+https://…git` repository URL

Do not add a `sideEffects` field: every module here has side effects, and a whitelist made
Rolldown tree-shake `src/touch.ts` out of the build.

### 2. Dependencies

- [x] Minor/patch updates (vite, eslint, prettier, typescript-eslint, fontsource, …)
- [x] Major updates: TypeScript 7, Vitest 5, commitlint 21, lint-staged 17, size-limit 14
- [x] Pin Node 24 via `.nvmrc` (CI reads it); `@types/node` stays on 24 to match

### 3. Bundle size

- [x] Inline only woff2 via own `src/font.css` — `style.css` 22.7 → 16.5 kB, budget lowered to 18 kB
- [x] Document CSP requirements (`font-src data:`, `img-src data:`) in README
- [x] Add OFL license notice for Press Start 2P (`LICENSE-FONT`, shipped in the npm package)

### 4. CI / GitHub Actions

- [ ] Run tests/lint before `npm publish` in `publish.yml`
- [ ] Minimal `permissions:` on all workflows
- [ ] Pin actions to commit SHAs
- [ ] Update `configure-pages` / `upload-pages-artifact`; add `concurrency` to deploy
- [ ] Build once per CI run instead of three times
- [ ] Add `publint` (and `@arethetypeswrong/cli` if types are shipped) to CI

### 5. Code quality

- [ ] Add Stylelint (`stylelint-config-standard`) for `src/**/*.css`
- [ ] Visual regression tests with Playwright against the demo
- [ ] Migrate `tseslint.config()` to `defineConfig` from `eslint/config`
- [x] Use `import.meta.dirname` instead of `__dirname`

### 6. Automation

- [ ] Dependabot or Renovate (grouped npm + GitHub Actions updates)
- [ ] Release automation (release-please or changesets) instead of manual CHANGELOG/tags

### 7. Cleanup

- [ ] Remove redundant `.npmignore` (covered by `files`)
- [ ] Remove Tailwind/Svelte leftovers in `.vscode/` and `allowBuilds: esbuild` in `pnpm-workspace.yaml`

### Optional

- [ ] Evaluate Biome or oxlint/oxfmt as a replacement for ESLint + Prettier
