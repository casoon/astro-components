import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://casoon.github.io',
  base: process.env.GITHUB_ACTIONS ? '/astro-components' : '/',
  devToolbar: {
    enabled: false,
  },
});
