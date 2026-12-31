import { componentCount, runtimeDependencies, scriptFree } from './facts';

export const usage = `---
import { BeforeAfter } from '@casoon/astro-components';
import { Image } from 'astro:assets';
import drawing from '../assets/drawing.webp';
import dusk from '../assets/dusk.webp';
---

<BeforeAfter labelBefore="Drawing" labelAfter="Dusk">
  <Image slot="before" src={drawing} alt="Line drawing" />
  <Image slot="after" src={dusk} alt="The house at dusk" />
</BeforeAfter>`;

const en = {
  title: 'Astro components for images, data and long reads.',
  lead: `${componentCount} components: comparison sliders, magnifiers, dithering, scroll stories, small charts and canvas backgrounds. They are plain .astro files. Drag the handle below to see the first one.`,
  heroLabel: 'BeforeAfter, live',
  stats: [
    { value: String(componentCount), label: 'components' },
    { value: String(scriptFree), label: 'of them without any client script' },
    { value: String(runtimeDependencies), label: 'runtime dependencies' },
    { value: '5 – 7', label: 'supported Astro versions' },
  ],
  images: {
    title: 'Look closer',
    lead: 'A magnifier, pins with explanations, a zoom dialog and side-by-side views. All of them work with a pointer, by touch and from the keyboard.',
    links: [{ label: 'Image tools', href: 'docs/components/image-tools/' }, { label: 'Image series', href: 'docs/components/image-series/' }],
  },
  print: {
    title: 'Turn an image into print',
    lead: 'The same image as dither, halftone and characters. The browser draws the effect, so it follows your colours in light and dark mode.',
    links: [{ label: 'Print effects', href: 'docs/components/print/' }],
  },
  story: {
    title: 'Tell a story step by step',
    lead: 'The text scrolls, the image stays and changes with it. A step can hold another component, like the slider in step two.',
    links: [{ label: 'Storytelling', href: 'docs/components/storytelling/' }, { label: 'Sections', href: 'docs/components/sections/' }],
  },
  surfaces: {
    title: 'Backgrounds that keep to themselves',
    lead: 'Four canvas surfaces that pause outside the viewport and stand still when the visitor prefers reduced motion.',
    links: [{ label: 'Surfaces', href: 'docs/components/surfaces/' }],
  },
  data: {
    title: 'Figures without a chart library',
    lead: 'HTML and SVG, rendered at build time, with a text alternative for every drawing. The values here are examples.',
    links: [{ label: 'Data', href: 'docs/components/data/' }],
  },
  how: {
    heading: 'How they are built',
    items: [
      { title: 'Content first', body: 'Text, images and values are in the HTML. Without JavaScript the page stays readable.' },
      { title: 'Native elements', body: 'Sliders are range inputs, the zoom view is a dialog, pins open popovers. Keyboard support comes with them.' },
      { title: 'Your colours', body: 'Five CSS variables set accent, surface, border, radius and mono font. Text colour and font are inherited.' },
      { title: 'Tested in two engines', body: 'Playwright checks keyboard, touch, reduced motion and page changes in Chromium and WebKit. axe checks all components in light and dark.' },
    ],
  },
  index: { title: 'All components', lead: 'Every name leads to a running example, its code and its props.', examples: 'See all examples' },
  quickstart: {
    lead: 'There is no integration to register and nothing to configure.',
    steps: ['Install <code>@casoon/astro-components</code>.', 'Import a component in an <code>.astro</code> file.', 'Pass images as slots or URLs and write your labels.'],
  },
  tradeoffs: {
    title: 'What to know before you choose it',
    items: [
      'The components only work in Astro. They are not React, Vue or Svelte components.',
      'Built-in labels are German and numbers use the German format. Both can be set per component.',
      'Print effects need images from your own domain or with CORS headers.',
      'Images that stay in place while scrolling need parents without overflow: hidden or auto.',
    ],
  },
  faq: [
    { q: 'Does it add JavaScript to my site?', a: `Only for the components you use. ${scriptFree} of ${componentCount} have no script at all. The others are small custom elements, and Astro includes each script once per page.` },
    { q: 'Does it work with Astro view transitions?', a: 'Yes. The components start when they enter the page and clean up when they leave it. The test suite covers page changes with ClientRouter.' },
    { q: 'Can I use optimised images from astro:assets?', a: 'Yes. BeforeAfter, ImageZoom, DetailLoupe, HotspotStage and ImageDither take an Image or Picture as slot. The others take a URL, for an imported image that is image.src.' },
    { q: 'What happens in browsers without scroll timelines or anchor positioning?', a: 'ScrollMaskHero uses a small script instead, the text marker is shown complete, and pin popovers use a simpler position. The content is the same.' },
  ],
  cta: { title: 'Put the first one on a page.', label: 'Read the quickstart' },
  examplesHref: 'demo/',
};

const de: typeof en = {
  title: 'Astro-Komponenten für Bilder, Daten und lange Texte.',
  lead: `${componentCount} Komponenten: Vergleichsregler, Lupen, Druckraster, Scroll-Geschichten, kleine Diagramme und Canvas-Hintergründe. Es sind einfache .astro-Dateien. Die erste läuft gleich hier: Regler ziehen.`,
  heroLabel: 'BeforeAfter, live',
  stats: [
    { value: String(componentCount), label: 'Komponenten' },
    { value: String(scriptFree), label: 'davon ganz ohne Client-Skript' },
    { value: String(runtimeDependencies), label: 'Laufzeit-Abhängigkeiten' },
    { value: '5 – 7', label: 'unterstützte Astro-Versionen' },
  ],
  images: {
    title: 'Genauer hinsehen',
    lead: 'Eine Lupe, Punkte mit Erklärungen, eine Großansicht und Bildpaare. Alle lassen sich mit Zeiger, Finger und Tastatur bedienen.',
    links: [{ label: 'Bildwerkzeuge (englisch)', href: 'docs/components/image-tools/' }, { label: 'Bildfolgen (englisch)', href: 'docs/components/image-series/' }],
  },
  print: {
    title: 'Aus dem Bild wird ein Druck',
    lead: 'Dasselbe Bild als Punktmuster, Druckraster und Zeichenbild. Der Browser zeichnet den Effekt, deshalb folgt er den eigenen Farben, hell wie dunkel.',
    links: [{ label: 'Druckeffekte (englisch)', href: 'docs/components/print/' }],
  },
  story: {
    title: 'Schritt für Schritt erzählen',
    lead: 'Der Text läuft, das Bild bleibt stehen und wechselt mit. Ein Schritt kann eine weitere Komponente enthalten, wie den Regler im zweiten.',
    links: [{ label: 'Erzählen (englisch)', href: 'docs/components/storytelling/' }, { label: 'Abschnitte (englisch)', href: 'docs/components/sections/' }],
  },
  surfaces: {
    title: 'Hintergründe, die sich zurückhalten',
    lead: 'Vier Canvas-Flächen. Außerhalb des sichtbaren Bereichs pausieren sie, bei reduzierter Bewegung stehen sie still.',
    links: [{ label: 'Flächen (englisch)', href: 'docs/components/surfaces/' }],
  },
  data: {
    title: 'Zahlen ohne Diagramm-Bibliothek',
    lead: 'HTML und SVG, beim Build erzeugt, mit Textalternative zu jeder Zeichnung. Die Werte hier sind Beispiele.',
    links: [{ label: 'Daten (englisch)', href: 'docs/components/data/' }],
  },
  how: {
    heading: 'Wie sie gebaut sind',
    items: [
      { title: 'Inhalt zuerst', body: 'Texte, Bilder und Werte stehen im HTML. Ohne JavaScript bleibt die Seite lesbar.' },
      { title: 'Native Elemente', body: 'Regler sind Range-Inputs, die Großansicht ist ein Dialog, Punkte öffnen Popover. Die Tastaturbedienung ist damit eingebaut.' },
      { title: 'Eigene Farben', body: 'Fünf CSS-Variablen setzen Akzent, Fläche, Rahmen, Radius und Monospace-Schrift. Textfarbe und Schrift werden geerbt.' },
      { title: 'In zwei Engines getestet', body: 'Playwright prüft Tastatur, Touch, reduzierte Bewegung und Seitenwechsel in Chromium und WebKit. axe prüft alle Komponenten in Hell und Dunkel.' },
    ],
  },
  index: { title: 'Alle Komponenten', lead: 'Jeder Name führt zum laufenden Beispiel mit Code und Props (englisch).', examples: 'Alle Beispiele ansehen' },
  quickstart: {
    lead: 'Es gibt keine Integration einzutragen und nichts zu konfigurieren.',
    steps: ['<code>@casoon/astro-components</code> installieren.', 'Komponente in einer <code>.astro</code>-Datei importieren.', 'Bilder als Slot oder URL übergeben und Beschriftungen setzen.'],
  },
  tradeoffs: {
    title: 'Was vorher zu wissen ist',
    items: [
      'Die Komponenten laufen nur in Astro. Es sind keine React-, Vue- oder Svelte-Komponenten.',
      'Eingebaute Beschriftungen sind deutsch, Zahlen im deutschen Format. Beides ist je Komponente einstellbar.',
      'Druckeffekte brauchen Bilder der eigenen Domain oder mit CORS-Freigabe.',
      'Bilder, die beim Scrollen stehen bleiben, brauchen Elternelemente ohne overflow: hidden oder auto.',
    ],
  },
  faq: [
    { q: 'Kommt damit JavaScript auf die Website?', a: `Nur für die verwendeten Komponenten. ${scriptFree} von ${componentCount} haben gar kein Skript. Die übrigen sind kleine Custom Elements, und Astro bindet jedes Skript einmal pro Seite ein.` },
    { q: 'Funktioniert das mit den View Transitions von Astro?', a: 'Ja. Die Komponenten starten, wenn sie auf die Seite kommen, und räumen auf, wenn sie verschwinden. Die Tests decken Seitenwechsel mit ClientRouter ab.' },
    { q: 'Lassen sich optimierte Bilder aus astro:assets verwenden?', a: 'Ja. BeforeAfter, ImageZoom, DetailLoupe, HotspotStage und ImageDither nehmen Image oder Picture als Slot. Die übrigen erwarten eine URL, bei importierten Bildern also image.src.' },
    { q: 'Was passiert in Browsern ohne Scroll-Timelines oder Anchor Positioning?', a: 'ScrollMaskHero nutzt dann ein kleines Skript, der Textmarker ist sofort vollständig, und die Popover der Punkte stehen an einer einfacheren Position. Der Inhalt ist derselbe.' },
  ],
  cta: { title: 'Die erste Komponente einbauen.', label: 'Zum Quickstart (englisch)' },
  examplesHref: 'de/demo/',
};

export const copy = { en, de };
