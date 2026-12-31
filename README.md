# @casoon/astro-components

Astro components for images, data and long-form pages: comparison sliders, magnifiers, dithering,
scroll stories, small charts and canvas backgrounds. Plain `.astro` files without runtime
dependencies.

**Documentation:** [casoon.github.io/astro-components](https://casoon.github.io/astro-components/) ·
**Live examples:** [all components](https://casoon.github.io/astro-components/demo/) ·
**Changelog:** [CHANGELOG.md](CHANGELOG.md)

[![Four components: BeforeAfter, DetailLoupe, HalftoneImage and AsciiImage](site/preview.webp)](https://casoon.github.io/astro-components/demo/)

## Installation

```sh
npm install @casoon/astro-components
```

Works with Astro 5, 6 and 7. There is no integration to register.

## Quick start

```astro
---
import { BeforeAfter, MarginNote } from '@casoon/astro-components';
import { Image } from 'astro:assets';
import draft from '../assets/draft.jpg';
import final from '../assets/final.jpg';
---

<BeforeAfter labelBefore="Draft" labelAfter="Final">
  <Image slot="before" src={draft} alt="First draft" />
  <Image slot="after" src={final} alt="Final version" />
</BeforeAfter>

<MarginNote label="Source">Both pictures were taken from the same spot.</MarginNote>
```

Each component also has its own path, such as `@casoon/astro-components/BeforeAfter`.

## Components

| Group | Components |
| --- | --- |
| [Image tools](https://casoon.github.io/astro-components/docs/components/image-tools/) | `BeforeAfter`, `ImageZoom`, `DetailLoupe`, `HotspotStage`, `ImageCompare` |
| [Image series](https://casoon.github.io/astro-components/docs/components/image-series/) | `Filmstrip`, `ImageSequence` |
| [Print effects](https://casoon.github.io/astro-components/docs/components/print/) | `ImageDither`, `HalftoneImage`, `AsciiImage` |
| [Surfaces](https://casoon.github.io/astro-components/docs/components/surfaces/) | `HairlineGrid`, `TopoContours`, `DitherSurface`, `FlockingSwarms`, `NoiseSurface` |
| [Storytelling](https://casoon.github.io/astro-components/docs/components/storytelling/) | `ScrollStory`, `MarginNote`, `TextHighlight`, `ChapterNavigation` |
| [Sections](https://casoon.github.io/astro-components/docs/components/sections/) | `ScrollMaskHero`, `StickyStack`, `StickyStackItem`, `HorizontalReel`, `MarqueeTicker` |
| [Data](https://casoon.github.io/astro-components/docs/components/data/) | `DeltaMetric`, `ComparisonBars`, `RangeGauge`, `Sparkline`, `SpecTable`, `Timeline` |
| [Typography](https://casoon.github.io/astro-components/docs/components/typography/) | `StaggerText`, `TabularMetric` |
| [Navigation](https://casoon.github.io/astro-components/docs/components/navigation/) | `TableOfContents`, `ReadingRuler` |
| [Code and interaction](https://casoon.github.io/astro-components/docs/components/code-and-interaction/) | `CodeFrame`, `MagneticAction` |

The built-in labels of the controls are German. Every label can be replaced through props, see
[Language and labels](https://casoon.github.io/astro-components/docs/guides/language-and-labels/).

## Theming

Five CSS variables set colour, surface, border, radius and mono font: `--casoon-accent`,
`--casoon-surface`, `--casoon-border`, `--casoon-radius` and `--casoon-mono`. Light and dark follow
`color-scheme`. Details: [Theming](https://casoon.github.io/astro-components/docs/getting-started/theming/).

## Development

```sh
npm install
npm run dev        # playground with all components on localhost:4321
npm run build      # type check and static build of the playground
npm test           # exports, docs and built HTML
npx playwright install chromium webkit
npm run test:e2e   # keyboard, touch, reduced motion and no JavaScript
```

The project site lives in `site/` and reads its pages from `docs/`:

```sh
cd site && pnpm install && pnpm dev
```

`llms.txt` lists all components and props in one file for coding assistants. It ships with the
package and is served at [/llms.txt](https://casoon.github.io/astro-components/llms.txt).

## License

[MIT](LICENSE) © CASOON
