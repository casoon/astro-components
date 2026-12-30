import pkg from '../../package.json';

// Figures of the start page, read from the package itself.
const legacy = ['CanvasGrid', 'BeforeAfterSlider', 'HeroSection', 'FlockingPixelSwarms'];
const sources = import.meta.glob<string>('../../components/**/*.astro', { eager: true, query: '?raw', import: 'default' });

const exported = Object.entries(pkg.exports).filter(
  ([name, file]) => file.endsWith('.astro') && !legacy.includes(name.slice(2)),
);

/** A component ships a script when its file, or a component it renders, has a `<script>`. */
function hasScript(path: string): boolean {
  const source = sources[path];
  if (/<script[\s>]/.test(source)) return true;
  return [...source.matchAll(/from '(\.[^']+\.astro)'/g)].some(([, target]) =>
    hasScript(new URL(target, `file:///a/b/${path.replaceAll('../', '')}`).pathname.replace('/a/b/', '../../')),
  );
}

export const componentCount = exported.length;
export const scriptFree = exported.filter(([, file]) => !hasScript(file.replace('./', '../../'))).length;
export const runtimeDependencies = Object.keys((pkg as { dependencies?: object }).dependencies ?? {}).length;
