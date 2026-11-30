import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.countyislandcommunity.com',
  redirects: {
    // Old news tag name, renamed Nov 2026.
    '/news/tag/health-and-safety': '/news/tag/fire-and-medical-services',
  },
});
