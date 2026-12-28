# Komponenten-Referenz (`@casoon/astro-components` v1.2)

Alle 18 Komponenten können gebündelt über `@casoon/astro-components` oder einzeln als Subpath (z. B. `@casoon/astro-components/HotspotStage`) importiert werden.

---

## 1. Surfaces (Retina Canvas)

Alle Canvas-Komponenten nutzen die gemeinsame Lifecycle-Engine (`client/canvas.ts`):
- Automatische Skalierung auf `window.devicePixelRatio` (max. `2`)
- `ResizeObserver` auf dem eigenen Container (kein `window.innerWidth`-Zwang)
- Automatisches Pausieren via `IntersectionObserver`, sobald die Komponente aus dem Viewport scrollt oder der Browser-Tab inaktiv ist
- Statischer Einzel-Frame ohne Endlos-Loop bei `prefers-reduced-motion: reduce`

### `HairlineGrid`
- **Props:** `variant` (`'lines' | 'crosshairs' | 'dots'`), `cellSize` (`36`), `fadeSpeed` (`0.024`), `neighbors` (`3`), `vignette` (`true`), `lineColor`, `accentColor`, `zIndex`

### `TopoContours`
- **Props:** `levels` (`9`), `resolution` (`14`), `speed` (`0.16`), `scale` (`0.0045`), `accentEvery` (`4`), `height` (`'100%'`)

### `DitherSurface`
- **Props:** `pixelSize` (`3`), `speed` (`0.35`), `contrast` (`1.2`), `bias` (`-0.08`), `accent` (`false`), `height` (`'100%'`)

### `FlockingSwarms`
- **Props:** `swarms` (`3`), `particlesPerSwarm` (`70`), `speed` (`1`), `trail` (`0.76`), `height` (`'420px'`), `showControls` (`false`)

---

## 2. Media & Optische Inspektion

### `BeforeAfter`
- **Slots:** `slot="before"`, `slot="after"`
- **Props:** `before`, `after`, `altBefore`, `altAfter`, `labelBefore`, `labelAfter`, `initial` (`50`), `orientation` (`'horizontal' | 'vertical'`), `aspectRatio`, `ariaLabel`

### `ImageZoom`
- **Default-Slot:** Beliebiges `<img>` oder Astro `<Image />`
- **Props:** `src`, `zoomSrc`, `alt`, `caption`, `triggerLabel`, `dialogLabel`

### `DetailLoupe`
- **Default-Slot:** Beliebiges `<img>` oder Astro `<Image />`
- **Props:** `src`, `zoomSrc`, `alt`, `zoom` (`2.5`), `lensSize` (`168`), `shape` (`'circle' | 'square'`), `caption`

### `ImageDither`
- **Default-Slot:** Beliebiges `<img>` oder Astro `<Image />`
- **Props:** `src`, `alt`, `algorithm` (`'atkinson' | 'bayer'`), `pixelSize` (`2`), `contrast` (`1.15`), `brightness` (`0`), `accent` (`false`), `revealOnHover` (`true`), `caption`

### `HotspotStage`
Interaktive Callout-Pins auf Basis der nativen Popover API (`popover="auto"`) und CSS Anchor Positioning (`position-area`).
- **Default-Slot:** Beliebiges `<img>`, `<svg>` oder Astro `<Image />`
- **Props:** `src`, `alt`, `pins` (`Array<{ x: number; y: number; label: string; detail: string; code?: string }>`), `caption`

---

## 3. Editorial Sections & Layout

### `ScrollMaskHero`
- **Slots:** `slot="media"`, Default-Slot
- **Props:** `kicker`, `title`, `subtitle`, `mediaSrc`, `mediaAlt`, `scrollHeight` (`'200vh'`), `initialInset` (`'14% 18% round 16px'`)

### `StickyStack` & `StickyStackItem`
- **`StickyStack` Props:** `topOffset` (`'5.5rem'`), `stepOffset` (`'1.35rem'`), `gap` (`'2.5rem'`)
- **`StickyStackItem` Props:** `index` (`0`), `code`, `title`, `tag`

### `HorizontalReel`
- **Default-Slot:** Beliebige Slide-Elemente
- **Props:** `label` (`'Galerie'`), `itemWidth` (`'min(82vw, 420px)'`), `gap` (`'1.25rem'`)

### `MarqueeTicker`
- **Default-Slot:** Optionale eigene Elemente (werden automatisch einmal mit `aria-hidden="true"` geklont)
- **Props:** `items` (`string[]`), `duration` (`28`), `direction` (`'left' | 'right'`), `separator` (`'·'`), `pauseOnHover` (`true`), `showControls` (`true`), `label`

---

## 4. Typografie, Navigation, Code & Interaktion

### `StaggerText`
- **Props:** `text`, `as` (`'h1'..'h4' | 'p' | 'span' | 'blockquote'`), `by` (`'words' | 'chars'`), `locale` (`'de'`), `staggerMs`, `delayMs` (`0`)

### `TabularMetric`
- **Props:** `value`, `label`, `prefix`, `suffix`, `decimals` (`0`), `locale` (`'de-DE'`), `meta`, `animate` (`true`)

### `ReadingRuler`
- **Props:** `position` (`'top' | 'bottom'`), `variant` (`'ticks' | 'hairline'`), `label`

### `TableOfContents`
Scrollspy-Gliederung für Astros `MarkdownHeading[]` via nativem CSS `scroll-target-group: auto` und `IntersectionObserver`-Fallback.
- **Props:** `headings` (`Array<{ depth: number; slug: string; text: string }>`), `title` (`'Inhalt'`), `minDepth` (`2`), `maxDepth` (`3`), `targetSelector` (`'main'`)

### `MagneticAction`
- **Props:** `strength` (`0.26`), `maxShift` (`14`)

### `CodeFrame`
- **Props:** `code`, `title`, `lang` (`'astro'`), `lineNumbers` (`true`), `copyLabel`
