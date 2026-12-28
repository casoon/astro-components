# @casoon/astro-components

Präzise, leichtgewichtige **Editorial-, Media- und Surface-Komponenten für Astro** — komplett **ohne Runtime-Dependencies**.

- **Live Specimen & Interaktive API-Doku:** https://casoon.github.io/astro-components/
- **AI / LLM-Spezifikation (`llms.txt`):** https://casoon.github.io/astro-components/llms.txt

Statt generischer Glow-Effekte oder schwerer JS-Animationsbibliotheken setzt `@casoon/astro-components` konsequent auf moderne Browser-Standards:
- **CSS Scroll-Driven Animations** (`animation-timeline: scroll()` / `view()`) & **CSS Scrollspy** (`scroll-target-group: auto`)
- **Popover API & CSS Anchor Positioning** (`popover="auto"` + `position-area`)
- **Native Custom Elements** (mehrfach pro Seite nutzbar, keine ID-Kollisionen, kompatibel mit Astros `<ClientRouter />`)
- **Build-Time-Typografie & Code-Gutter** über `Intl.Segmenter` im Astro-Frontmatter (0 Byte Layout-Shift)
- **Optische Media-Tools & 1-Bit Bill-Atkinson-Dithering** (`ImageDither`, `DetailLoupe`, `HotspotStage`, `BeforeAfter`, `ImageZoom`)
- **Retina-kalibrierte Canvas-Surfaces** (`devicePixelRatio`, `ResizeObserver`, automatisches Pausieren außerhalb des Viewports via `IntersectionObserver` und volle `prefers-reduced-motion`-Unterstützung)
- **Adaptives Light/Dark-Theming** via `light-dark()`, `currentColor` und `--casoon-accent`

## Installation

```bash
npm install @casoon/astro-components
# oder
pnpm add @casoon/astro-components
```

Unterstützt **Astro 5, 6 und 7**.

## Alle 18 Komponenten

| Kategorie | Komponente | Beschreibung |
| :--- | :--- | :--- |
| **Surfaces** | `HairlineGrid` | Interaktives 0.5px-Retina-Linien-, Fadenkreuz- oder Punktraster |
| **Surfaces** | `TopoContours` | Kartografische Echtzeit-Höhenlinien (Marching Squares) |
| **Surfaces** | `DitherSurface` | Prozedurales 8×8 Bayer Ordered Dithering im 1-Bit-/Print-Stil |
| **Surfaces** | `FlockingSwarms` | Transparenter Schwarm-/Murmuration-Hintergrund inkl. optionaler WCAG-Pause |
| **Media** | `BeforeAfter` | Verzögerungsfreier Vorher/Nachher-Vergleich mit `<Picture>`-Slots & Tastatur-Support |
| **Media** | `ImageZoom` | Bild-Lightbox auf Basis von `<dialog closedby="any">` & View Transitions API |
| **Media** | `DetailLoupe` | Optische Präzisions-Lupe mit Fadenkreuz-HUD & Pfeiltasten-Steuerung |
| **Media** | `ImageDither` | Echtes 1-Bit Bill-Atkinson- & Bayer-Dithering für Fotos (adaptiv für Light/Dark) |
| **Media** | `HotspotStage` | Interaktive Bild-Pins über native Popover API & CSS Anchor Positioning |
| **Sections** | `ScrollMaskHero` | Scroll-gekoppelte Hero-Blende (`view-timeline`) mit Media- & Content-Slots |
| **Sections** | `StickyStack` / `StickyStackItem` | Gestapelte Editorial-Kapitelkarten mit Tabular-Index |
| **Sections** | `HorizontalReel` | Horizontale Scroll-Snap-Galerie mit nativer CSS-Scroll-Fade-Maske & Live-Zähler |
| **Sections** | `MarqueeTicker` | Compositor-Endlos-Laufband mit Hover-Stopp & WCAG-Pause-Steuerung |
| **Typography** | `StaggerText` | Build-Time Wort-/Zeichen-Splitting (`Intl.Segmenter`) mit Baseline-Masken-Reveal |
| **Typography** | `TabularMetric` | Schweizer Kennzahlen-Anzeige (`tabular-nums`) mit sanftem Viewport-Count-Up |
| **Navigation** | `ReadingRuler` | Kalibrierter Scroll-Fortschritts-Maßstab am Viewport-Rand |
| **Navigation** | `TableOfContents` | Scrollspy-Gliederung für Astros `MarkdownHeading[]` via CSS `scroll-target-group` |
| **Interaction** | `MagneticAction` | Gedämpfte physische Cursor-Anziehung für primäre Buttons & Links |
| **Editorial** | `CodeFrame` | Technischer Code-Block mit Tabular-Zeilennummern & Invoker-Copy-Button |

> **Abwärtskompatibilität zu v0.3:** `CanvasGrid`, `BeforeAfterSlider`, `HeroSection` und `FlockingPixelSwarms` werden weiterhin als kompatible Aliase exportiert.

## Schnellstart

```astro
---
import {
  ReadingRuler,
  HairlineGrid,
  StaggerText,
  BeforeAfter,
  ImageDither,
} from '@casoon/astro-components';
import { Image } from 'astro:assets';
import draftImg from '../assets/draft.jpg';
import finalImg from '../assets/final.jpg';
---

<ReadingRuler variant="ticks" />

<section style="position: relative; padding: 6rem 2rem;">
  <HairlineGrid variant="crosshairs" cellSize={40} />
  <StaggerText as="h1" text="Gestaltung mit technischer Präzision." />
</section>

<BeforeAfter altBefore="Entwurf" altAfter="Final" aspectRatio="16 / 10">
  <Image slot="before" src={draftImg} alt="Entwurf" />
  <Image slot="after" src={finalImg} alt="Final" />
</BeforeAfter>

<ImageDither src="/portrait.jpg" algorithm="atkinson" revealOnHover={true} />
```

Alle Props und Beispiele findest du in [docs/COMPONENTS.md](docs/COMPONENTS.md) sowie interaktiv unter https://casoon.github.io/astro-components/docs/.

## Theming

```css
:root {
  color-scheme: light dark;
  --casoon-accent: light-dark(#c2410c, #fb923c);
}
```

## Lokale Entwicklung, Tests & Playground

```bash
npm install
npm run dev     # Startet Specimen & API-Doku unter localhost:4321
npm run check   # Führt astro check für Library + Playground aus
npm test        # Prüft Package-Exports, SSR-Build & Komponenten-Verträge
npm run build   # Vollständiger Typecheck + statischer Build des Playgrounds
```

## Lizenz

[MIT](LICENSE) © CASOON
