import { defineConfig } from 'astro/config';
import { applyRedirects, redirects } from './redirects.mjs';

// Static hosts without server-side redirects get meta-refresh stubs for these.
// Targets are fully resolved so a stub never points at another alias.
const staticRedirects = Object.fromEntries(
  Object.entries(redirects)
    .filter(([from]) => from.endsWith('/'))
    .map(([from, to]) => [from.replace(/\/$/, ''), applyRedirects(to)]),
);

export default defineConfig({
  site: 'https://www.globalainews.in',
  outDir: process.env.ASTRO_OUT_DIR || './dist',
  trailingSlash: 'always',
  build: { format: 'directory' },
  vite: {
    server: {
      allowedHosts: ['.sisko.replit.dev'],
    },
  },
  redirects: staticRedirects,
  compressHTML: true,
  markdown: {
    shikiConfig: { theme: 'github-light' },
  },
});
