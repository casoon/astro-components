import ComponentIndex from './components/ComponentIndex.astro';
import Example from './components/Example.astro';

// Components for docs/ MDX, which cannot import anything itself.
export const components = { ComponentIndex, Example };
