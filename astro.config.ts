import { defineConfig } from 'astro/config';
import { settings } from './src/site.config';

// You shouldn't need to change anything here. Edit src/site.config.ts instead.
export default defineConfig({
  site: settings.url,
});
