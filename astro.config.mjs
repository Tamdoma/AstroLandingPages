// @ts-check
import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel/serverless';

// https://astro.build/config
export default defineConfig({
  output: 'hybrid', // Use 'hybrid' for SSG pages and SSR API routes
  adapter: vercel(),
});