import { defineConfig } from 'astro/config';

// SITE_BASE is only set for the GitHub Pages preview (served from /totalvitals/).
export default defineConfig({
  site: process.env.SITE_URL || 'https://totalvitals.com',
  base: process.env.SITE_BASE || '/',
  output: 'static',
});
