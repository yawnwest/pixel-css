# Changelog

## [Unreleased]

### Removed

- CommonJS build (`dist/index.cjs`); the package is now ESM only

### Changed

- Bundle only the woff2 font (no woff fallback): `style.css` shrinks from 22.7 kB to 16.5 kB (brotli)

### Fixed

- Importing the JS entry no longer throws during server-side rendering

## [0.5.0] - 2026-03-30

### Removed

- Made library framework agnostic by removing depedency to Tailwind v4

## [0.4.2] - 2026-03-26

### Fixed

- Added CSS import in index.js

## [0.4.1] - 2026-03-26

### Changed

- Reduced opacity of text placeholders

### Fixed

- Removed mouse over effects for buttons and radios on touchscreens
- Buttons have now visible click effect on touchscreens
- Button in panel does not move anymore on click in safari

## [0.4.0] - 2026-03-25

### Added

- Tailwind
- Buttons
- Inputs: text input, textarea, select, progressbar, checkbox, radio
- Panels and cards
- Customized cursors

### Changed

- Color palette
- Playground to demo
- Refactored all existing CSS rules
- Size limit: 35 kb -> 25 kb

## [0.3.0] - 2026-03-17

### Added

- Initialized repo
- Setup CI
- Some basic styling
- A sample playground

[0.5.0]: https://github.com/yawnwest/pixel-css/compare/v0.4.2...v0.5.0
[0.4.2]: https://github.com/yawnwest/pixel-css/compare/v0.4.1...v0.4.2
[0.4.1]: https://github.com/yawnwest/pixel-css/compare/v0.4.0...v0.4.1
[0.4.0]: https://github.com/yawnwest/pixel-css/compare/v0.3.0...v0.4.0
[0.3.0]: https://github.com/yawnwest/pixel-css/releases/tag/v0.3.0
