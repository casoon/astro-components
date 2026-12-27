# Komponenten-Referenz (`@casoon/astro-components`)

Alle Komponenten können entweder gebündelt über `@casoon/astro-components` oder einzeln als Subpath (`@casoon/astro-components/BeforeAfter`) importiert werden.

---

## 1. Surfaces (Retina Canvas)

Alle Canvas-Komponenten nutzen die gemeinsame Lifecycle-Engine (`client/canvas.ts`):
- Automatische Skalierung auf `window.devicePixelRatio` (max. `2`)
- `ResizeObserver` auf dem eigenen Container (kein `window.innerWidth`-Zwang)
- Automatisches Pausieren via `IntersectionObserver`, sobald die Komponente aus dem Viewport scrollt oder der Browser-Tab inaktiv ist
- Statischer Einzel-Frame ohne Endlos-Loop bei `prefers-reduced-motion: reduce`

### `HairlineGrid`
Architektonisches Hintergrundraster mit subtil aufleuchtenden Nachbarzellen.

| Prop | Typ | Standard | Beschreibung |
| :--- | :--- | :--- | :--- |
| `variant` | `'lines' \| 'crosshairs' \| 'dots'` | `'lines'` | Geometrie des Rasters |
| `cellSize` | `number` | `36` | Zellengröße in CSS-Pixeln |
| `fadeSpeed` | `number` | `0.024` | Ausklinggeschwindigkeit pro Frame |
| `neighbors` | `number` | `3` | Anzahl aktivierter Nachbarzellen bei Bewegung |
| `vignette` | `boolean` | `true` | Weiche CSS-`mask-image`-Vignette zu den Rändern |
| `lineColor` | `string` | CSS-Token | Optionale Linienfarbe |
| `accentColor` | `string` | `--casoon-accent` | Optionale Akzentfarbe |

### `TopoContours`
Echtzeit-Höhenlinien auf Basis eines 2D-Skalarfelds mit **Marching-Squares**-Isolinien-Extraktion.

| Prop | Typ | Standard | Beschreibung |
| :--- | :--- | :--- | :--- |
| `levels` | `number` | `9` | Anzahl der Höhenstufen |
| `resolution` | `number` | `14` | Abtastraster in CSS-Pixeln |
| `speed` | `number` | `0.16` | Animationsgeschwindigkeit |
| `scale` | `number` | `0.0045` | Maßstab/Frequenz der Topografie |
| `accentEvery` | `number` | `4` | Jede N-te Zähllinie in Akzentfarbe (`0` = monochrom) |
| `height` | `string` | `'100%'` | CSS-Höhe des Containers |

### `DitherSurface`
Quantisiert ein prozedurales Lichtfeld über eine **8×8-Bayer-Matrix** in ein scharfes 1-Bit-Raster.

| Prop | Typ | Standard | Beschreibung |
| :--- | :--- | :--- | :--- |
| `pixelSize` | `number` | `3` | Kantenlänge eines Dither-Pixels in CSS-px |
| `speed` | `number` | `0.35` | Wellengeschwindigkeit |
| `contrast` | `number` | `1.2` | Kontraststeilheit |
| `bias` | `number` | `-0.08` | Helligkeits-Verschiebung (`-0.4` bis `0.4`) |
| `accent` | `boolean` | `false` | Nutzt `--casoon-accent` statt `currentColor` |
| `height` | `string` | `'100%'` | CSS-Höhe des Containers |

### `FlockingSwarms`
Transparenter Schwarm-Hintergrund mit lokaler Separation, Cursor-Abstoßung und optionalem Pause-Button nach WCAG 2.2.2.

| Prop | Typ | Standard | Beschreibung |
| :--- | :--- | :--- | :--- |
| `swarms` | `number` | `3` | Anzahl unabhängiger Schwärme |
| `particlesPerSwarm` | `number` | `70` | Partikel pro Schwarm |
| `speed` | `number` | `1` | Geschwindigkeitsfaktor |
| `trail` | `number` | `0.76` | Nachleuchten (`0` = keines, `0.92` = lang) |
| `height` | `string` | `'420px'` | CSS-Höhe |
| `showControls` | `boolean` | `false` | Blendet einen Pause/Play-Button ein |

---

## 2. Media & Interaktion

### `BeforeAfter`
Verzögerungsfreier Bild- und Elementvergleich auf Basis eines nativen `<input type="range">` (volle Maus-, Touch-, Tastatur- und Screenreader-Unterstützung).

- **Slots:** `slot="before"` und `slot="after"` (ideal für Astros `<Image />` oder `<Picture />`)
- **Props:** `before`, `after`, `altBefore`, `altAfter`, `labelBefore`, `labelAfter`, `initial` (`0–100`), `orientation` (`'horizontal' | 'vertical'`), `aspectRatio`, `ariaLabel`

### `ImageZoom`
Editorial-Lightbox auf Basis von nativem `<dialog closedby="any">` (inkl. Safari-Backdrop-Fallback) und nahtlosem Morphing über die **View Transitions API**.

- **Default-Slot:** Beliebiges `<img>` oder Astro `<Image />`
- **Props:** `src`, `zoomSrc` (optionale HD-Quelle), `alt`, `caption`, `triggerLabel`, `dialogLabel`

---

## 3. Editorial Sections & Layout

### `ScrollMaskHero`
Scroll-gekoppelte Blende (`clip-path: inset(...)` + `scale`) über native CSS `view-timeline`.

- **Slots:** `slot="media"` (Bild, Video oder Canvas-Surface wie `<DitherSurface />`) sowie Default-Slot für freie Hero-Inhalte
- **Props:** `kicker`, `title`, `subtitle`, `mediaSrc`, `mediaAlt`, `scrollHeight` (`'200vh'`), `initialInset` (`'14% 18% round 16px'`)

### `StickyStack` & `StickyStackItem`
Gestapelte Kapitelkarten mit fortlaufendem Tabular-Code (`01`, `02`, `03`).

```astro
<StickyStack topOffset="5.5rem" stepOffset="1.35rem">
  <StickyStackItem index={0} title="Konzept" tag="Phase 1">Inhalt …</StickyStackItem>
  <StickyStackItem index={1} title="Umsetzung" tag="Phase 2">Inhalt …</StickyStackItem>
</StickyStack>
```

---

## 4. Typografie & Navigation

### `StaggerText`
Zerlegt Text **zur Build-Zeit** per `Intl.Segmenter` Unicode-sicher in Wörter oder Grapheme — ohne Client-JS-Splitting und mit sauberem Screenreader-Text.

| Prop | Typ | Standard | Beschreibung |
| :--- | :--- | :--- | :--- |
| `text` | `string` | — | Darzustellender Text |
| `as` | `'h1' \| 'h2' \| 'h3' \| 'h4' \| 'p' \| 'span' \| 'blockquote'` | `'h2'` | HTML-Element |
| `by` | `'words' \| 'chars'` | `'words'` | Segmentierungs-Modus |
| `locale` | `string` | `'de'` | Sprache für `Intl.Segmenter` |
| `staggerMs` | `number` | `32` / `15` | Verzögerung pro Segment in ms |
| `delayMs` | `number` | `0` | Startverzögerung in ms |

### `TabularMetric`
Kennzahl mit `font-variant-numeric: tabular-nums`, serverseitig vorformatiert via `Intl.NumberFormat`.

- **Props:** `value`, `label`, `prefix`, `suffix`, `decimals` (`0`), `locale` (`'de-DE'`), `meta`, `animate` (`true`)

### `ReadingRuler`
Scroll-Fortschrittsanzeige über `animation-timeline: scroll(root block)`.

- **Props:** `position` (`'top' | 'bottom'`), `variant` (`'ticks' | 'hairline'`), `label`
