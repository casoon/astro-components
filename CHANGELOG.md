# Changelog

All notable changes to `@casoon/astro-components` are listed here. The package follows
[Semantic Versioning](https://semver.org/).

## [Unreleased]

## [1.3.0] - 2026-12-31

### Added

- **Code:** `CodeFrame` shows file tabs, syntax colours rendered at build time, highlighted lines
  and diffs.
- **Data:** `Sparkline`, `DeltaMetric`, `RangeGauge`, `ComparisonBars`, `SpecTable` and `Timeline`
  show series, comparisons and events.
- **Image series:** `ImageSequence` plays frames with the scroll position. `Filmstrip` is a gallery
  with thumbnails, counter and progress.
- **Image tools:** `ImageCompare` zooms and pans two images together.
- **Image tools:** `ImageZoom` supports groups, a counter, pinch zoom and panning.
- **Image tools:** `BeforeAfter` can switch as a toggle, play a preview and move in sync with others.
- **Image tools:** `HotspotStage` accepts slots for its popovers, connector lines and a legend.
- **Navigation:** `ChapterNavigation` links to the previous and next chapter. `ReadingRuler` shows
  the progress of one article, chapter marks and the remaining reading time.
- **Print effects:** `HalftoneImage` and `AsciiImage` draw an image as halftone dots or characters.
- **Print effects:** `ImageDither` supports Floyd-Steinberg, duotone and colour palettes.
- **Sections:** `HorizontalReel` offers thumbnails, a progress bar and sync with other reels.
- **Storytelling:** `ScrollStory`, `MarginNote` and `TextHighlight` combine chapters, margin notes and
  marked text.
- **Surfaces:** `NoiseSurface` adds a still paper, film grain or print texture.
- **Surfaces:** `TopoContours` and `DitherSurface` get a pause button with `showControls`.
- **Theming:** shared CSS variables set radius, border, surface and mono font for all components.
- **Typography:** `StaggerText` animates single lines and has three variants. `TabularMetric` shows the
  previous value, the difference and the series.

### Changed

- **Image tools:** arrow keys move `BeforeAfter` by 2 %, with `Shift` by 10 %. Before, a key press moved it
  by 0.2 %.
- **Labels:** all hints and status messages of the controls can be replaced through props.
- **Docs:** the [project site](https://casoon.github.io/astro-components/) shows every component
  running, with its source and props. README, changelog and docs are in English.
- **Contributors:** Playwright checks keyboard, touch, reduced motion, page changes and pages without
  JavaScript in Chromium and WebKit, and runs axe over all components in light and dark.

### Fixed

- **Accessibility:** secondary text and line numbers reach a contrast of 4.5:1.
- **Accessibility:** handles, bars, scales and focus rings stay visible with forced colours.
- **Code:** long lines in `CodeFrame` can be scrolled with the keyboard in every browser.
- **Image tools:** the trigger of `ImageZoom` includes the alternative text of its image, its close button
  is named after its visible text, and the dialog scrolls when the window is too low for it.
- **Image tools:** the focus ring of `HotspotStage` pins is visible on light images.
- **Image tools:** after closing `ImageZoom` with Escape, focus returns to the trigger in WebKit too.
- **Sections:** the opening of `ScrollMaskHero` works when the CSS was minified.
- **Sections:** a focused link in a `StickyStackItem` is no longer hidden under the cards above it.
- **Sections:** links used as slides in `HorizontalReel` keep their role and name.
- **Sections:** the left edge of `HorizontalReel` no longer fades at the start of the row when the CSS
  was minified.
- **Surfaces:** the drawn surfaces use their light lines on dark pages when no colours are set.

## [1.2.0] - 2026-12-28

### Added

- **Image tools:** `HotspotStage` annotates images with the native Popover API and CSS anchor
  positioning, with a fallback layout for browsers without it.
- **Navigation:** `TableOfContents` marks the current section of `MarkdownHeading[]` or of headings
  found in `<main>`, with CSS `scroll-target-group` and an `IntersectionObserver` fallback.
- **Sections:** `MarqueeTicker` runs a line of text that stops on hover and focus, has a pause button
  and stands still with `prefers-reduced-motion`.
- **Docs:** `llms.txt` describes the package for language models, in the npm package and on the site.
- **Contributors:** the workflow `publish.yml` publishes to npm with provenance.

## [1.1.0] - 2026-12-28

### Added

- **Code:** `CodeFrame` frames code with line numbers rendered at build time and a copy button.
- **Image tools:** `DetailLoupe` is a magnifier with crosshair, live coordinates and keyboard control.
- **Interaction:** `MagneticAction` lets buttons and links lean towards a precise pointer.
- **Print effects:** `ImageDither` renders images with Atkinson or 8×8 Bayer dithering and adapts to
  light and dark.
- **Sections:** `HorizontalReel` is a scroll-snap gallery with edge fade, counter and screen reader
  status.
- **Contributors:** specimen and API pages with `<ClientRouter />`, contract tests with `node:test`
  and deployment to GitHub Pages.

## [1.0.0] - 2026-12-28

### Added

- **Image tools:** `BeforeAfter` and `ImageZoom`.
- **Navigation:** `ReadingRuler`.
- **Sections:** `ScrollMaskHero`, `StickyStack` and `StickyStackItem`.
- **Surfaces:** `HairlineGrid`, `TopoContours`, `DitherSurface` and `FlockingSwarms`.
- **Typography:** `StaggerText` and `TabularMetric`.

### Changed

- **Package:** rebuilt without runtime dependencies for Astro 5, 6 and 7.
- **Package:** an `exports` map and named exports from `index.ts`. `CanvasGrid`, `BeforeAfterSlider`,
  `HeroSection` and `FlockingPixelSwarms` from 0.3 stay available as aliases.
- **Surfaces:** all canvas components share one engine (`client/canvas.ts`) that handles pixel density
  and resizing, pauses off screen and respects `prefers-reduced-motion`.

### Removed

- **Surfaces:** `MovingBackground`, `MovingBackground2` and `PixelGridBackground`.
