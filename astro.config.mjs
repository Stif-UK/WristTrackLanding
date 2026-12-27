import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import tailwindcss from '@tailwindcss/vite'; // Note: Astro 5+ uses the Vite plugin for Tailwind v4

export default defineConfig({
  site: 'https://www.wristtrack.app',
  integrations: [mdx()],
  vite: {
    plugins: [tailwindcss()],
  },
});
