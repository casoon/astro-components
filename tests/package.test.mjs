import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pkg = JSON.parse(fs.readFileSync(path.join(rootDir, 'package.json'), 'utf8'));
const indexSource = fs.readFileSync(path.join(rootDir, 'index.ts'), 'utf8');

function listAstroFiles(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...listAstroFiles(full));
    } else if (entry.name.endsWith('.astro')) {
      results.push(full);
    }
  }
  return results;
}

test('package.json has zero runtime dependencies, valid subpath exports, and ships llms.txt + CHANGELOG', () => {
  assert.equal(pkg.dependencies, undefined, 'Library must remain zero-dependency at runtime');
  assert.ok(pkg.exports && typeof pkg.exports === 'object', 'package.json must define exports');

  for (const [subpath, target] of Object.entries(pkg.exports)) {
    assert.equal(typeof target, 'string', `Export ${subpath} must map to a string path`);
    const resolved = path.join(rootDir, target);
    assert.ok(fs.existsSync(resolved), `Export "${subpath}" points to missing file: ${target}`);
  }

  assert.ok(fs.existsSync(path.join(rootDir, 'llms.txt')), 'llms.txt must exist at package root');
  assert.ok(fs.existsSync(path.join(rootDir, 'CHANGELOG.md')), 'CHANGELOG.md must exist at package root');
});

test('index.ts barrel exports all 56 modern components and 4 v0.3 compatibility aliases', () => {
  const expectedExports = [
    'HairlineGrid',
    'TopoContours',
    'DitherSurface',
    'FlockingSwarms',
    'BeforeAfter',
    'ImageZoom',
    'DetailLoupe',
    'ImageDither',
    'HotspotStage',
    'ScrollMaskHero',
    'StickyStack',
    'StickyStackItem',
    'HorizontalReel',
    'MarqueeTicker',
    'StaggerText',
    'TabularMetric',
    'ReadingRuler',
    'TableOfContents',
    'MagneticAction',
    'CodeFrame',
    'ScrollStory',
    'MarginNote',
    'TextHighlight',
    'ChapterNavigation',
    'Sparkline',
    'DeltaMetric',
    'RangeGauge',
    'ComparisonBars',
    'SpecTable',
    'Timeline',
    'ImageSequence',
    'ImageCompare',
    'Filmstrip',
    'HalftoneImage',
    'AsciiImage',
    'NoiseSurface',
    // High-end showcase components
    'BorderBeam',
    'LiquidGlass',
    'MeshAurora',
    'ShaderWave',
    'SpotlightBento',
    'TiltCard',
    'CommandPalette',
    'DockMagnifier',
    'KineticScramble',
    'CursorLens',
    'ContainerScroll3D',
    'AnimatedBeam',
    'LampStage',
    'RippleField',
    'OrbitShowcase',
    'TextMorph',
    'RollingDigits',
    'TerminalReplay',
    'RetroGrid3D',
    'CursorTrail',
    // Legacy v0.3 aliases
    'CanvasGrid',
    'BeforeAfterSlider',
    'HeroSection',
    'FlockingPixelSwarms',
  ];

  assert.deepEqual(Object.keys(pkg.exports).filter(key => pkg.exports[key].endsWith('.astro')).sort(),
    expectedExports.map(name => './' + name).sort());
  for (const name of expectedExports) {
    assert.match(
      indexSource,
      new RegExp(`export\\s*\\{\\s*default\\s+as\\s+${name}\\s*\\}`),
      `Missing named export "${name}" in index.ts`
    );
  }
});

test('all .astro components avoid invalid directives and hardcoded static element IDs', () => {
  const astroFiles = listAstroFiles(path.join(rootDir, 'components'));
  assert.ok(astroFiles.length >= 22, `Expected >= 22 component files, found ${astroFiles.length}`);

  for (const file of astroFiles) {
    const content = fs.readFileSync(file, 'utf8');
    const rel = path.relative(rootDir, file);

    assert.doesNotMatch(
      content,
      /<script[^>]*\bis:client\b/,
      `${rel} uses invalid Astro directive "is:client"`
    );

    assert.doesNotMatch(
      content,
      /\bid="[a-zA-Z0-9_-]+"/,
      `${rel} contains a hardcoded static id="..." that would collide across multiple instances`
    );

    assert.doesNotMatch(
      content,
      /placehold\.co/,
      `${rel} still references external placehold.co placeholder URLs`
    );
  }
});

test('built playground static pages render the component catalogue cleanly', () => {
  const distIndex = path.join(rootDir, 'playground', 'dist', 'index.html');
  const distDocs = path.join(rootDir, 'playground', 'dist', 'docs', 'index.html');
  const distLlms = path.join(rootDir, 'playground', 'dist', 'llms.txt');

  assert.ok(fs.existsSync(distIndex), 'playground/dist/index.html should exist after build');
  assert.ok(fs.existsSync(distDocs), 'playground/dist/docs/index.html should exist after build');
  assert.ok(fs.existsSync(distLlms), 'playground/dist/llms.txt should be copied from public/');

  const specimenHtml = fs.readFileSync(distIndex, 'utf8');
  const docsHtml = fs.readFileSync(distDocs, 'utf8');

  const expectedSpecimenMarkers = [
    '<casoon-reading-ruler',
    '<casoon-hairline-grid',
    '<casoon-stagger-text',
    '<casoon-tabular-metric',
    '<casoon-marquee-ticker',
    '<casoon-scroll-mask-hero',
    '<casoon-before-after',
    '<casoon-image-zoom',
    '<casoon-detail-loupe',
    '<casoon-image-dither',
    'popover="auto"',
    '<casoon-scroll-story',
    '<casoon-margin-note',
    '<casoon-image-sequence',
    '<casoon-image-compare',
    'data-mode="halftone"',
    'data-mode="ascii"',
    'data-algorithm="floyd-steinberg"',
    'data-algorithm="duotone"',
    'data-diff="+"',
    'data-highlight="true"',
    '<polyline',
    '<feTurbulence',
    'Δ -160',
    '<caption',
    '<time datetime="2026-03"',
    'rel="next"',
    '<casoon-topo-contours',
    '<casoon-dither-surface',
    '<casoon-flocking-swarms',
    '<casoon-horizontal-reel',
    '<casoon-magnetic-action',
    '<casoon-code-frame',
  ];

  for (const marker of expectedSpecimenMarkers) {
    assert.ok(specimenHtml.includes(marker), `Built specimen HTML is missing ${marker}`);
  }

  assert.ok(docsHtml.includes('<casoon-toc'), 'Built docs HTML is missing <casoon-toc>');
});

test('documentation covers the component subpaths and both llms.txt copies match', () => {
  const spec = fs.readFileSync(path.join(rootDir, 'llms.txt'), 'utf8');
  const docs = fs.readFileSync(path.join(rootDir, 'playground/dist/docs/index.html'), 'utf8');
  assert.equal(fs.readFileSync(path.join(rootDir, 'playground/dist/llms.txt'), 'utf8'), spec);
  const legacy = ['CanvasGrid', 'BeforeAfterSlider', 'HeroSection', 'FlockingPixelSwarms'];
  for (const [subpath, file] of Object.entries(pkg.exports)) {
    const name = subpath.slice(2);
    if (!file.endsWith('.astro') || legacy.includes(name)) continue;
    assert.ok(spec.includes(`  ${name},`), `Missing ${name} in llms.txt`);
    const group = name === 'StickyStackItem' ? 'StickyStack' : name;
    assert.ok(docs.includes(`id="${group.toLowerCase()}"`), `Missing docs for ${name}`);
  }
});

test('docs/ and the examples of the project site cover every component and prop', () => {
  const legacy = ['CanvasGrid', 'BeforeAfterSlider', 'HeroSection', 'FlockingPixelSwarms'];
  const docsDir = path.join(rootDir, 'docs/components');
  const sections = new Map();
  for (const file of fs.readdirSync(docsDir)) {
    for (const section of fs.readFileSync(path.join(docsDir, file), 'utf8').split(/^## /m).slice(1)) {
      const [heading] = section.split('\n', 1);
      sections.set(heading.trim(), section);
    }
  }

  for (const [subpath, file] of Object.entries(pkg.exports)) {
    const name = subpath.slice(2);
    if (!file.endsWith('.astro') || legacy.includes(name)) continue;
    const group = name === 'StickyStackItem' ? 'StickyStack' : name;
    const section = sections.get(group);
    assert.ok(section, `docs/components/ has no section "${group}"`);
    assert.ok(section.includes(`<Example name="${group}" />`), `Docs of ${group} run no example`);
    assert.ok(fs.existsSync(path.join(rootDir, `site/src/examples/${group}.astro`)), `Missing example ${group}`);

    const source = fs.readFileSync(path.join(rootDir, file), 'utf8');
    const props = source.match(/interface Props[^{]*\{(.*?)\n\}/s)?.[1] ?? '';
    for (const [, comment = '', prop] of props.matchAll(/(?:^ {2}\/\*\*(.*)\*\/\n)?^ {2}(\w+)\??:/gm)) {
      if (comment.includes('Legacy')) continue;
      assert.ok(section.includes(`\`${prop}\``), `Docs of ${name} do not mention the prop "${prop}"`);
    }
  }
});

test('component markup compiles with Astro 5 and 6: static slot names, no type assertions', () => {
  for (const file of listAstroFiles(path.join(rootDir, 'components'))) {
    const markup = fs.readFileSync(file, 'utf8').split(/^---$/m).slice(2).join('---').split(/<style|<script/)[0];
    assert.doesNotMatch(markup, /<slot[^>]*\bname=\{/, `${file}: computed slot name`);
    assert.doesNotMatch(markup, /[\w)}\]] as [A-Z]\w*</, `${file}: type assertion in markup`);
  }
});
