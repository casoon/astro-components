# Komponenten-Referenz (`@casoon/astro-components` v1.1)

Alle 15 Komponenten können gebündelt über `@casoon/astro-components` oder einzeln als Subpath (z. B. `@casoon/astro-components/ImageDither`) importiert werden.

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
Verzögerungsfreier Bild- und Elementvergleich auf Basis eines nativen `<input type="range">`.
- **Slots:** `slot="before"`, `slot="after"`
- **Props:** `before`, `after`, `altBefore`, `altAfter`, `labelBefore`, `labelAfter`, `initial` (`50`), `orientation` (`'horizontal' | 'vertical'`), `aspectRatio`, `ariaLabel`

### `ImageZoom`
Editorial-Lightbox auf Basis von nativem `<dialog closedby="any">` (inkl. Safari-Backdrop-Fallback) und nahtlosem Morphing über die **View Transitions API**.
- **Default-Slot:** Beliebiges `<img>` oder Astro `<Image />`
- **Props:** `src`, `zoomSrc`, `alt`, `caption`, `triggerLabel`, `dialogLabel`

### `DetailLoupe`
Optische Präzisions-Lupe mit Fadenkreuz-HUD, Live-Koordinaten und vollständiger Tastatursteuerung (Fokus + Pfeiltasten, `Shift` für größere Schritte).
- **Default-Slot:** Beliebiges `<img>` oder Astro `<Image />`
- **Props:** `src`, `zoomSrc`, `alt`, `zoom` (`2.5`), `lensSize` (`168`), `shape` (`'circle' | 'square'`), `caption`

### `ImageDither`
Echtes 1-Bit **Bill-Atkinson-Error-Diffusion-Dithering** (`'atkinson'`) oder geordnetes 8×8-Bayer-Dithering (`'bayer'`) auf beliebigen Bildern — reagiert live auf Light-/Dark-Mode-Wechsel.
- **Default-Slot:** Beliebiges `<img>` oder Astro `<Image />`
- **Props:** `src`, `alt`, `algorithm` (`'atkinson' | 'bayer'`), `pixelSize` (`2`), `contrast` (`1.15`), `brightness` (`0`), `accent` (`false`), `revealOnHover` (`true`), `caption`

---

## 3. Editorial Sections & Layout

### `ScrollMaskHero`
Scroll-gekoppelte Blende (`clip-path: inset(...)` + `scale`) über native CSS `view-timeline`.
- **Slots:** `slot="media"`, Default-Slot
- **Props:** `kicker`, `title`, `subtitle`, `mediaSrc`, `mediaAlt`, `scrollHeight` (`'200vh'`), `initialInset` (`'14% 18% round 16px'`)

### `StickyStack` & `StickyStackItem`
Gestapelte Kapitelkarten mit fortlaufendem Tabular-Code (`01`, `02`, `03`).
- **`StickyStack` Props:** `topOffset` (`'5.5rem'`), `stepOffset` (`'1.35rem'`), `gap` (`'2.5rem'`)
- **`StickyStackItem` Props:** `index` (`0`), `code`, `title`, `tag`

### `HorizontalReel`
Horizontale Scroll-Snap-Galerie mit nativer CSS-Scroll-Fade-Maske (`@property` + `scroll(self inline)`), Vor/Zurück-Steuerung, Fokus-Schutz an den Endpunkten und `aria-live="polite"`-Status.
- **Default-Slot:** Beliebige Slide-Elemente (`<article>`, `<figure>`, Karten)
- **Props:** `label` (`'Galerie'`), `itemWidth` (`'min(82vw, 420px)'`), `gap` (`'1.25rem'`)

---

## 4. Typografie, Code & Interaktion

### `StaggerText`
Unicode-sicheres Wort- oder Graphem-Splitting **zur Build-Zeit** per `Intl.Segmenter`.
- **Props:** `text`, `as` (`'h1'..'h4' | 'p' | 'span' | 'blockquote'`), `by` (`'words' | 'chars'`), `locale` (`'de'`), `staggerMs`, `delayMs` (`0`)

### `TabularMetric`
Kennzahl mit `font-variant-numeric: tabular-nums`, serverseitig vorformatiert via `Intl.NumberFormat`.
- **Props:** `value`, `label`, `prefix`, `suffix`, `decimals` (`0`), `locale` (`'de-DE'`), `meta`, `animate` (`true`)

### `ReadingRuler`
Scroll-Fortschrittsanzeige über `animation-timeline: scroll(root block)`.
- **Props:** `position` (`'top' | 'bottom'`), `variant` (`'ticks' | 'hairline'`), `label`

### `MagneticAction`
Gedämpfte physische Cursor-Anziehung für primäre Buttons & Links (`@media (hover: hover) and (pointer: fine)` + `prefers-reduced-motion: no-preference`).
- **Props:** `strength` (`0.26`), `maxShift` (`14`)

### `CodeFrame`
Technischer Code-Block mit Build-Time-Zeilennummern (`tabular-nums`) und deklarativem Invoker-Copy-Button (`command="--copy"` + Clipboard-Fallback & Screenreader-Status).
- **Props:** `code`, `title`, `lang` (`'astro'`), `lineNumbers` (`true`), `copyLabel`
