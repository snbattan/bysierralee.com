// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// NOTE: Do NOT set `base` or `build.assetsPrefix` here.
// Webflow Cloud injects the mount path at build time and overwrites them.
// See design.md §9 and README.md.
export default defineConfig({
  site: 'https://bysierralee.com',
  vite: {
    plugins: [tailwindcss()],
  },
});
