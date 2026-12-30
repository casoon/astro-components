// Every example is one .astro file: rendered live and shown as source, so the two cannot drift.
const live = import.meta.glob<{ default: (props: object) => unknown }>('./*.astro', { eager: true });
const raw = import.meta.glob<string>('./*.astro', { eager: true, query: '?raw', import: 'default' });

export function example(name: string) {
  const file = `./${name}.astro`;
  if (!(file in live)) throw new Error(`No example "${name}" in src/examples/`);
  return { Live: live[file].default, code: raw[file].trimEnd() };
}

export interface ExampleEntry {
  name: string;
  /** What the component does, one sentence. */
  text: string;
}
export interface ExampleGroup {
  /** Docs page of the group: docs/components/<id>. */
  id: string;
  title: string;
  titleDe: string;
  items: ExampleEntry[];
}

export const groups: ExampleGroup[] = [
  {
    id: 'image-tools',
    title: 'Image tools',
    titleDe: 'Bildwerkzeuge',
    items: [
      { name: 'BeforeAfter', text: 'Two versions of an image under one handle, as slider or toggle.' },
      { name: 'ImageZoom', text: 'Opens an image in a dialog with zoom, panning and groups.' },
      { name: 'DetailLoupe', text: 'A magnifier that follows the pointer, a finger or the arrow keys.' },
      { name: 'HotspotStage', text: 'Numbered pins on an image, each with a popover.' },
      { name: 'ImageCompare', text: 'Two images side by side that zoom and pan together.' },
    ],
  },
  {
    id: 'image-series',
    title: 'Image series',
    titleDe: 'Bildfolgen',
    items: [
      { name: 'Filmstrip', text: 'A gallery with thumbnails, counter and progress bar.' },
      { name: 'ImageSequence', text: 'Plays a series of frames with the scroll position.' },
    ],
  },
  {
    id: 'print',
    title: 'Print effects',
    titleDe: 'Druckeffekte',
    items: [
      { name: 'ImageDither', text: 'Four dithering algorithms, in one colour or a palette.' },
      { name: 'HalftoneImage', text: 'A halftone screen whose dots grow with the darkness of the image.' },
      { name: 'AsciiImage', text: 'Draws the image with characters.' },
    ],
  },
  {
    id: 'surfaces',
    title: 'Surfaces',
    titleDe: 'Flächen',
    items: [
      { name: 'HairlineGrid', text: 'A grid of lines, crosshairs or dots that reacts to the pointer.' },
      { name: 'TopoContours', text: 'Moving contour lines, like a topographic map.' },
      { name: 'DitherSurface', text: 'A moving field of light in 1-bit dither.' },
      { name: 'FlockingSwarms', text: 'Swarms of particles with an optional pause button.' },
      { name: 'NoiseSurface', text: 'A still texture: paper, film grain or print.' },
    ],
  },
  {
    id: 'storytelling',
    title: 'Storytelling',
    titleDe: 'Erzählen',
    items: [
      { name: 'ScrollStory', text: 'Text steps scroll past an image that changes with them.' },
      { name: 'MarginNote', text: 'A note in the margin that folds up on narrow screens.' },
      { name: 'TextHighlight', text: 'A text marker that is drawn while scrolling.' },
      { name: 'ChapterNavigation', text: 'Links to the previous and next chapter with progress.' },
    ],
  },
  {
    id: 'sections',
    title: 'Sections',
    titleDe: 'Abschnitte',
    items: [
      { name: 'ScrollMaskHero', text: 'A full-height opening whose image mask widens on scroll.' },
      { name: 'StickyStack', text: 'Cards that stack on top of each other while scrolling.' },
      { name: 'HorizontalReel', text: 'A horizontal row of slides with scroll snapping.' },
      { name: 'MarqueeTicker', text: 'A running line of text that can be paused.' },
    ],
  },
  {
    id: 'data',
    title: 'Data',
    titleDe: 'Daten',
    items: [
      { name: 'DeltaMetric', text: 'A figure with its previous value and the difference.' },
      { name: 'ComparisonBars', text: 'Horizontal bars on a shared zero line.' },
      { name: 'RangeGauge', text: 'A value on a scale with a target range.' },
      { name: 'Sparkline', text: 'A small line chart as SVG.' },
      { name: 'SpecTable', text: 'A data sheet with units and labelled rows and columns.' },
      { name: 'Timeline', text: 'Dated events in the order you pass them.' },
    ],
  },
  {
    id: 'typography',
    title: 'Typography',
    titleDe: 'Typografie',
    items: [
      { name: 'StaggerText', text: 'Text that appears by word, character or line.' },
      { name: 'TabularMetric', text: 'A key figure that counts up when it comes into view.' },
    ],
  },
  {
    id: 'navigation',
    title: 'Navigation',
    titleDe: 'Navigation',
    items: [
      { name: 'TableOfContents', text: 'An outline that marks the section being read.' },
      { name: 'ReadingRuler', text: 'A ruler at the window edge that shows reading progress.' },
    ],
  },
  {
    id: 'code-and-interaction',
    title: 'Code and interaction',
    titleDe: 'Code und Interaktion',
    items: [
      { name: 'CodeFrame', text: 'Code with file tabs, highlighted lines, diff and copy button.' },
      { name: 'MagneticAction', text: 'A button or link that leans towards the pointer.' },
    ],
  },
];
