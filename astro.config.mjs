// @ts-check
import { defineConfig } from 'astro/config';

import cloudflare from '@astrojs/cloudflare';
import vue from '@astrojs/vue';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { loadEnv } from 'vite';

const { PUBLIC_SITE_URL } = loadEnv(process.env.NODE_ENV || 'production', process.cwd(), 'PUBLIC_');

// https://astro.build/config
export default defineConfig({
  site: PUBLIC_SITE_URL || 'http://localhost:4321',
  build: { format: 'file' },
  trailingSlash: 'never',
  session: false,
  adapter: cloudflare(),
  integrations: [vue(), sitemap()],
  vite: { plugins: [tailwindcss()], build: { assetsInlineLimit: 0 } }
});
