import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';
import { isRouteVisibleInSitemap } from './src/lib/routeVisibility.mjs';

const config = {
  site: 'https://ruckingrevolution.org',
};

export default defineConfig({
  site: config.site,
  adapter: vercel(),
  devToolbar: {
    enabled: false,
  },
  build: {
    inlineStylesheets: 'never',
  },
  vite: {
    plugins: [tailwindcss()]
  },
  integrations: [
    sitemap({
      filter: (page) => {
        const pathname = new URL(page).pathname.replace(/\/$/, '') || '/';
        return isRouteVisibleInSitemap(pathname);
      }
    })
  ]
});
