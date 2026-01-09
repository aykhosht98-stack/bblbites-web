import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

// https://astro.build/config
export default defineConfig({
  integrations: [tailwind()],
  output: 'static',
  site: 'https://bblbites.com',
  base: '/',
  // Handle dynamic routes that aren't pre-rendered
  adapter: undefined, // Static mode
});

