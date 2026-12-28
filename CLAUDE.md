# CLAUDE.md

Guidance for Claude Code and contributors working in this repository.

## Project

`@yawnwest/pixel-css` — a framework-agnostic CSS library with a pixel-art aesthetic, published to npm.

- `src/index.css` — entry stylesheet; imports reset, theme tokens, base styles and components
- `src/theme.css` — design tokens (colors, typography, spacing, pixel corners, motion), incl. dark mode
- `src/components/*.css` — components (button, card, panel, stack, text, form)
- `src/touch.ts` — JS module for the pressed state on touch screens (`.btn-pressing`; `:active`
  only applies to devices with hover)
- `src/index.ts` — JS entry: imports the CSS and the touch module
- `src/cursors/` — custom cursors (`.aseprite` sources + exported `.png`)
- `demo/` — demo site, deployed to GitHub Pages (`vite --mode demo`)
- `tests/` — Vitest tests (string checks against source and `dist/style.css`)
- `tests/visual/` — Playwright screenshot tests against the built demo (Chromium + WebKit)

Build output (`dist/`, ESM only): `index.js`, `style.css`. The font (Press Start 2P via
`@fontsource`, woff2 only, declared in `src/font.css`) and cursor PNGs are inlined into `style.css` as data URIs.

## Commands

```bash
pnpm dev            # demo dev server on :5173
pnpm build          # library build -> dist/
pnpm test           # builds, then runs vitest
pnpm lint           # eslint + stylelint (lint:ts, lint:css)
pnpm lint:package   # publint
pnpm typecheck      # tsc (TS 7)
pnpm format:check   # prettier
pnpm size           # size-limit (brotli: index.js 1 kB, style.css 18 kB)
pnpm test:visual    # screenshot tests in a Linux container (Apple `container`)
pnpm test:visual:update  # write new baselines after an intended visual change
```

## Conventions

- Package manager: pnpm 12, pinned in `packageManager` (the lockfile also locks pnpm itself).
  Dependabot does not update that field: check `pnpm view pnpm version` now and then. pnpm
  installs no package younger than one day (`minimumReleaseAge`); if an install fails with
  `ERR_PNPM_MINIMUM_RELEASE_AGE_VIOLATION`, wait or run `pnpm clean --lockfile && pnpm install`.
- Node version is pinned in `.nvmrc` (26, current LTS; move on to the
  next LTS each October). Keep `@types/node` on the same major: Dependabot ignores its major
  updates, so bump it together with `.nvmrc`.
- TypeScript runs side by side: `typescript` is aliased to `@typescript/typescript6` (TS 6 API
  for typescript-eslint, which does not support TS 7 yet), `@typescript/native` is TS 7 and
  provides `tsc`. Drop the alias once typescript-eslint supports TS 7.
  Dependabot does not see npm aliases: update both by hand.
- size-limit uses `@size-limit/file` (brotli size of the shipped files). The bundling presets
  use Rolldown, which can no longer bundle CSS.
- Conventional Commits: commitlint checks local commits (husky), `.github/workflows/pr-title.yml`
  checks PR titles (they become the squash commit on `main`). lint-staged runs
  eslint/stylelint/prettier on commit.
- Prettier: no semicolons, single quotes, trailing commas (es5), print width 100.
- Work on a feature branch, never directly on `main`.

## Visual tests

Screenshots differ between operating systems, so baselines are never made on macOS directly.
`scripts/visual.sh` runs Playwright in the official image `mcr.microsoft.com/playwright:v<version>-noble`
on linux/amd64 via Apple `container` (needs `container system start` once per boot); the CI job
`visual` uses the same image, its tag read from the lockfile. When a Playwright update or an intended
style change breaks the job, run `pnpm test:visual:update` on that branch, look at the changed PNGs
and commit them. On failure CI uploads the report (`playwright-report`) as an artifact.
The script gives the container 8 CPUs and 8 GB: with the default 1 GB a run under Rosetta took
over 30 minutes instead of under one.

## Releases

A release is a GitHub release. There is no `CHANGELOG.md`: the release notes on
https://github.com/yawnwest/pixel-css/releases are the changelog (older entries were moved
there on 2026-12-20).

The steps are in the README ("Releasing"). In short: draft a GitHub release with a new tag
`vX.Y.Z` on `main`, generate and edit the notes, publish; `.github/workflows/publish.yml` does
the rest via npm trusted publishing (OIDC).

`package.json` keeps the placeholder version `0.0.0-development`; do not bump it by hand.
The workflow file name `publish.yml` is registered on npmjs.com — do not rename it.

The ruleset "Protect main" requires the checks `test`, `dependency-review`, `pr-title` and
`visual`. They match job names: renaming a job blocks every merge until the ruleset is updated.

After `publish.yml` succeeds, npm may take a few minutes to show the new version.

The repo only allows squash merges, so the PR title becomes the commit on `main` and shows up
in the generated release notes. Use a Conventional Commit as the PR title (checked
in CI).

release-please was tried for 0.6.0 and dropped (2026-12-20): too many moving parts for a
one-person project (bot PRs, a token so CI runs on them, its own file formats).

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
- [x] Pin Node via `.nvmrc` (CI reads it), now 26 LTS; `@types/node` on the same major

### 3. Bundle size

- [x] Inline only woff2 via own `src/font.css` — `style.css` 22.7 → 16.5 kB, budget lowered to 18 kB
- [x] Document CSP requirements (`font-src data:`, `img-src data:`) in README
- [x] Add OFL license notice for Press Start 2P (`LICENSE-FONT`, shipped in the npm package)

### 4. CI / GitHub Actions

- [x] Run all checks before `npm publish` in `publish.yml`
- [x] Minimal `permissions:` on all workflows; `persist-credentials: false` on checkout
- [x] Pin actions to commit SHAs (latest majors as of 2026-12-20)
- [x] Update Pages actions; add `concurrency` to all workflows
- [x] Build once per CI run instead of three times
- [x] Add `publint` (`pnpm lint:package`) to CI and release (no types shipped, so no attw)

### 5. Code quality

- [x] Add Stylelint (`stylelint-config-standard`, `pnpm lint:css`) — autofix left `dist/style.css` byte-identical
- [x] Visual regression tests with Playwright against the demo (Chromium + WebKit, light and dark,
      focus/hover/pressed states)
- [x] Migrate to `defineConfig` from `eslint/config`; lint all `*.ts` incl. configs
- [x] Use `import.meta.dirname` instead of `__dirname`

### 6. Automation

- [x] Dependabot: weekly, grouped, 7-day cooldown, npm + GitHub Actions
- [x] Publish from GitHub releases (version from tag, release notes replace `CHANGELOG.md`)

### 7. Cleanup

- [x] Remove redundant `.npmignore` (covered by `files`)
- [x] Remove Tailwind/Svelte leftovers in `.vscode/`, `pnpm-workspace.yaml`, `.prettierignore`

### Optional

- [x] Evaluated Biome 2.6 (2026-12-20): not adopted. Lint+format ~0.2 s vs ~1.6 s, which does
      not matter at this size; its formatter would rewrite ~200 lines (mostly demo HTML and CSS),
      and its CSS linting is narrower than Stylelint. Revisit if the project grows.

## Review 2026-12-20: decisions

Code and tooling review, decided point by point with the user.

Done:

- [x] Panel header uses `translate` like the rest of the library (was `transform`)
- [x] pnpm 10.32 → 12.30
- [x] `engines.node` `>=20` → `>=24` (Node 20 and 22 are out of or near end of life)
- [x] PR title check in CI (`pr-title.yml`); commitlint stays for local commits

Decided after testing on a comparison page, done for 0.7.0:

- [x] Focus: text fields turn border and drop shadow blue; buttons get a pixel-shaped ring from
      four hard drop shadows (`--pixel-focus-ring`) instead of a clipped/rectangular outline
- [x] Dark mode via `light-dark()` + `color-scheme`; `data-theme` works on any element.
      `build.cssTarget` must stay at browsers with native `light-dark()` — otherwise Lightning CSS
      polyfills it, resolving colors on `:root` only and breaking nested `data-theme`
- [x] Contrast: text uses new `--color-*-text` tokens (NES palette where possible), all ≥ 4.5:1 on
      background and surface in both modes; fills keep the bright NES colors; primary #0058f8,
      neutral #6e6e6e
- [x] Headings use the font's only weight (no faux bold)
- [x] Touch: the pressed state is released once the finger moves more than 10 px (scrolling);
      `:active` only counts with `@media (hover: hover)`, as iOS keeps it during a scroll; buttons
      are not selectable (`user-select`, `-webkit-touch-callout`), so a long press still clicks
- [x] Cascade layers: `pixel-css.reset`, `.theme`, `.base`, `.components`

Found by the visual tests, fixed in 0.7.1:

- [x] `body` and `[data-theme]` set `background-color` and `color` from the tokens (base layer):
      `color` inherits as a resolved value, so text in a nested `data-theme` kept the outer color

Decided against: grouping the generated release notes via `.github/release.yml`.

Checked on 2026-12-28:

- [x] Dependabot handles the pnpm 12 lockfile (first weekly run on 2026-12-27, #27)
