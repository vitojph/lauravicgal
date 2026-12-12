// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { imageOptimizer } from './src/integrations/imageOptimizer';

// https://astro.build/config
export default defineConfig({
  site: 'https://lauravicgal.art',
  vite: {
    plugins: [tailwindcss()]
  },
  integrations: [sitemap(), imageOptimizer()]
});