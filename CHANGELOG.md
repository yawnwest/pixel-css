# Changelog

## [0.6.0](https://github.com/yawnwest/pixel-css/compare/v0.5.0...v0.6.0) (2026-12-20)


### ⚠ BREAKING CHANGES

* dist/index.cjs is no longer published; the package is ESM only.

### Bug Fixes

* **deps:** drop stale esbuild 0.27.4 from the lockfile ([#16](https://github.com/yawnwest/pixel-css/issues/16)) ([bd2d801](https://github.com/yawnwest/pixel-css/commit/bd2d80135c443ed6324c6b733afd04bccdff777f))
* importing the JS entry no longer throws during server-side rendering ([11d93d7](https://github.com/yawnwest/pixel-css/commit/11d93d7b11e6029d3326decacdbdf71c7b70fa22))
* modernize build, tooling and CI ([#13](https://github.com/yawnwest/pixel-css/issues/13)) ([11d93d7](https://github.com/yawnwest/pixel-css/commit/11d93d7b11e6029d3326decacdbdf71c7b70fa22))


### Performance Improvements

* inline the font as woff2 only; style.css shrinks from 22.7 kB to 16.5 kB (brotli) ([11d93d7](https://github.com/yawnwest/pixel-css/commit/11d93d7b11e6029d3326decacdbdf71c7b70fa22))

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
