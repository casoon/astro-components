// @ts-check
import { copyFile } from 'node:fs/promises';
import casoonPages from '@casoon/pages-theme';
import { defineConfig } from 'astro/config';

// Project page: https://casoon.github.io/astro-components/ — `base` is the GitHub Pages path.
export default defineConfig({
  site: 'https://casoon.github.io/astro-components',
  base: '/astro-components/',
  integrations: [
    {
      // The package ships its own llms.txt; the theme keeps a file that already exists.
      name: 'package-llms-txt',
      hooks: {
        'astro:build:done': ({ dir }) =>
          copyFile(new URL('../llms.txt', import.meta.url), new URL('llms.txt', dir)),
      },
    },
    casoonPages({
      name: 'astro-components',
      description:
        'Astro components for images, data and long-form pages: comparison sliders, magnifiers, dithering, scroll stories, metrics and canvas surfaces. No runtime dependencies.',
      tagline: 'Astro components for images and long reads',
      repo: 'casoon/astro-components',
      branch: 'master',
      license: 'MIT',
      casoon: { path: '/webentwicklung/', label: 'Webentwicklung' },
      packages: [{ label: 'npm', href: 'https://www.npmjs.com/package/@casoon/astro-components' }],
      showcase: false,
      demo: { label: 'Examples', de: 'Beispiele' },
      mdxComponents: './src/mdx-components.ts',
      docsGroups: {
        'getting-started': 'Getting started',
        components: 'Components',
        guides: 'Guides',
      },
    }),
  ],
});
