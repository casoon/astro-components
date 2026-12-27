# @casoon/astro-components

Präzise, leichtgewichtige **Editorial-, Media- und Surface-Komponenten für Astro** — komplett **ohne Runtime-Dependencies**.

Statt generischer Glow-Effekte oder schwerer JS-Animationsbibliotheken setzt `@casoon/astro-components` konsequent auf moderne Browser-Standards:
- **CSS Scroll-Driven Animations** (`animation-timeline: scroll()` / `view()`) auf dem Compositor-Thread
- **Native Custom Elements** (mehrfach pro Seite nutzbar, keine ID-Kollisionen, kompatibel mit Astros `<ClientRouter />`)
- **Build-Time-Typografie** über `Intl.Segmenter` im Astro-Frontmatter (0 Byte Layout-Shift)
- **Retina-kalibrierte Canvas-Surfaces** (`devicePixelRatio`, `ResizeObserver`, automatisches Pausieren außerhalb des Viewports via `IntersectionObserver` und volle `prefers-reduced-motion`-Unterstützung)
- **Adaptives Light/Dark-Theming** via `light-dark()`, `currentColor` und `--casoon-accent`

## Installation

```bash
npm install @casoon/astro-components
# oder
pnpm add @casoon/astro-components
```

Unterstützt **Astro 5, 6 und 7**.

## Komponenten-Übersicht

| Kategorie | Komponente | Beschreibung |
| :--- | :--- | :--- |
| **Surfaces** | `HairlineGrid` | Interaktives 0.5px-Retina-Linien-, Fadenkreuz- oder Punktraster |
| **Surfaces** | `TopoContours` | Kartografische Echtzeit-Höhenlinien (Marching Squares) |
| **Surfaces** | `DitherSurface` | 8×8 Bayer Ordered Dithering im 1-Bit-/Print-Stil |
| **Surfaces** | `FlockingSwarms` | Transparenter Schwarm-/Murmuration-Hintergrund inkl. optionaler WCAG-Pause |
| **Media** | `BeforeAfter` | Verzögerungsfreier Vorher/Nachher-Vergleich mit `<Picture>`-Slots & Tastatur-Support |
| **Media** | `ImageZoom` | Bild-Lightbox auf Basis von `<dialog closedby="any">` & View Transitions API |
| **Sections** | `ScrollMaskHero` | Scroll-gekoppelte Hero-Blende (`view-timeline`) mit Media- & Content-Slots |
| **Sections** | `StickyStack` / `StickyStackItem` | Gestapelte Editorial-Kapitelkarten mit Tabular-Index |
| **Typography** | `StaggerText` | Build-Time Wort-/Zeichen-Splitting (`Intl.Segmenter`) mit Baseline-Masken-Reveal |
| **Typography** | `TabularMetric` | Schweizer Kennzahlen-Anzeige (`tabular-nums`) mit sanftem Viewport-Count-Up |
| **Navigation** | `ReadingRuler` | Minimalistischer Scroll-Fortschritts-Maßstab am Viewport-Rand |

> **Abwärtskompatibilität zu v0.3:** `CanvasGrid`, `BeforeAfterSlider`, `HeroSection` und `FlockingPixelSwarms` werden weiterhin als kompatible Aliase exportiert.

## Schnellstart

```astro
---
import {
  ReadingRuler,
  HairlineGrid,
  StaggerText,
  BeforeAfter,
  ImageZoom,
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
```

Alle Props und Beispiele findest du in [docs/COMPONENTS.md](docs/COMPONENTS.md).

## Theming

Alle Komponenten passen sich automatisch an `color-scheme: light dark` an. Über eine einzige CSS-Variable lässt sich die Akzentfarbe global oder pro Sektion überschreiben:

```css
:root {
  color-scheme: light dark;
  --casoon-accent: light-dark(#c2410c, #fb923c);
}
```

## Lokale Entwicklung & Playground

Das Repository enthält unter `playground/` eine vollständige Specimen- & Demo-Seite:

```bash
npm install
npm run dev     # Startet den interaktiven Astro-Playground
npm run check   # Führt astro check für Library + Playground aus
npm run build   # Prüft Typen und baut den Playground
```

## Lizenz

[MIT](LICENSE) © CASOON
