// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Deployed to GitHub Pages as a user site (https://<username>.github.io).
export default defineConfig({
  site: 'https://deepanshujha.github.io',
  vite: {
    plugins: [tailwindcss()],
  },
});
