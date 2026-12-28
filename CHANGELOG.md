# Changelog

Alle relevanten Änderungen an `@casoon/astro-components` werden in dieser Datei dokumentiert.

## [1.2.0] - 2026-12-28

### Hinzugefügt
- **`HotspotStage`**: Interaktive Bild- und Architektur-Annotationen auf Basis der nativen HTML Popover API (`popover="auto"`) und CSS Anchor Positioning (`position-area` mit `position-try-fallbacks` sowie automatischem Fallback-Layout).
- **`TableOfContents`**: Editorial-Scrollspy-Gliederung für Astros `MarkdownHeading[]` (oder automatische Client-Erkennung in `<main>`), basierend auf nativem CSS `scroll-target-group: auto` (`:target-current`) und `IntersectionObserver`-Fallback.
- **`MarqueeTicker`**: Compositor-beschleunigtes Endlos-Laufband mit einmaligem `aria-hidden`-Klon, Hover-/Fokus-Stopp, WCAG-2.2.2-Pause/Play-Button und statischem Scroll-Fallback bei `prefers-reduced-motion: reduce`.
- **`llms.txt`**: Kompakte maschinenlesbare Paket-Spezifikation im npm-Paket und unter `/llms.txt` in der Live-Dokumentation.
- **GitHub Release & npm Publish Workflow**: Automatisierter Release-Workflow (`.github/workflows/publish.yml`) mit Unterstützung für npm Trusted Publishing (OIDC `--provenance`).

## [1.1.0] - 2026-12-28

### Hinzugefügt
- **`DetailLoupe`**: Optische 2.5×-Präzisionslupe mit Fadenkreuz-HUD, Live-Koordinaten und Tastatursteuerung.
- **`ImageDither`**: Echtes 1-Bit Bill-Atkinson-Error-Diffusion- und 8×8-Bayer-Dithering für Fotos und Grafiken mit Live-Light/Dark-Anpassung.
- **`HorizontalReel`**: Horizontale Scroll-Snap-Galerie mit CSS-Scroll-Fade-Maske (`@property` + `scroll(self inline)`), Tabular-Zähler und `aria-live`-Status.
- **`MagneticAction`**: Gedämpfte physische Cursor-Anziehung für primäre Buttons & Links (`pointer: fine`).
- **`CodeFrame`**: Technischer Code-Rahmen mit Build-Time-Zeilennummern und Invoker-Copy-Button (`command="--copy"`).
- Zweiseitige Astro-Specimen- & API-Dokumentation mit `<ClientRouter />`, `node:test`-Vertragstests und automatischem GitHub-Pages-Deployment.

## [1.0.0] - 2026-12-28

### Geändert & Neu aufgebaut
- Vollständige Reaktivierung und Neuarchitektur ohne Runtime-Dependencies für Astro 5, 6 und 7.
- Saubere `exports`-Map in `package.json` und zentraler Barrel-Export (`index.ts`) inkl. v0.3-Kompatibilitäts-Aliasen (`CanvasGrid`, `BeforeAfterSlider`, `HeroSection`, `FlockingPixelSwarms`).
- Gemeinsame Retina- & Lifecycle-Canvas-Engine (`client/canvas.ts`) mit `devicePixelRatio`, `ResizeObserver`, `IntersectionObserver`-Auto-Pause und `prefers-reduced-motion`-Support.
- Neue Primitives: `HairlineGrid`, `TopoContours`, `DitherSurface`, `FlockingSwarms`, `BeforeAfter`, `ImageZoom`, `ScrollMaskHero`, `StickyStack` / `StickyStackItem`, `StaggerText`, `TabularMetric`, `ReadingRuler`.
- Generische Alt-Prototypen (`MovingBackground`, `MovingBackground2`, `PixelGridBackground`) entfernt.
