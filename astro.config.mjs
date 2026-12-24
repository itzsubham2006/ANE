import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

export default defineConfig({
  site: 'https://ane.services',
  compressHTML: true,
  integrations: [react()],
});
