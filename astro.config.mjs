import { defineConfig, sessionDrivers } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import cloudflare from '@astrojs/cloudflare';

export default defineConfig({
  site: 'https://airfryertoolkit.com',
  output: 'server',
  trailingSlash: 'never',
  build: { format: 'file' },
  // Astro 7 defaults to 'jsx', which drops the line-break whitespace between
  // inline elements and would run words together on existing pages.
  compressHTML: true,
  // No images are processed on the server, so the public /_image endpoint must not spend the
  // Cloudflare Images quota. Passthrough only returns this site's own files, unchanged.
  adapter: cloudflare({ imageService: 'passthrough' }),
  // No logins and no sessions. Without this the adapter binds a SESSION KV store nothing uses.
  session: { driver: sessionDrivers.null() },
  i18n: {
    locales: ['en', 'es', 'pt', 'fr', 'de'],
    defaultLocale: 'en',
    routing: {
      prefixDefaultLocale: false,
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});