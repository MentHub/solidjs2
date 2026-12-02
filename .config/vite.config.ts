import solid from '@solidjs/vite-plugin';
import { defineConfig } from 'vite';

/**
 * Shared config for both rendering modes.
 * - `ssr: false` (this file, CSR): no index.html and no mount file — the
 *   plugin generates the entries around src/App.tsx (wrapped in
 *   src/Document.tsx) and `vite build` prerenders the shell into a purely
 *   static dist/client.
 * - `ssr: true` (vite.config.ssr.ts, SSR): pages stream from the server and
 *   hydrate; `vite build` also emits the server bundle to dist/server.
 */
export const createViteConfig = (ssr: boolean) =>
  defineConfig({
    plugins: [
      // `extensions` makes @solidjs/vite-plugin also compile the `?pick=` route
      // modules the fileRoutes plugin emits (their ids end in a query string).
      solid({
        start: true,
        ssr,
        extensions: ['.jsx', '.tsx'],
        diagnostics: false,
      }),
    ],
    server: {
      port: 3000,
    },
    build: {
      target: 'esnext',
      assetsInlineLimit: 0,
    },
    resolve: {
      alias: [
        { find: '@schema', replacement: '/@schema' },
        { find: '@app', replacement: '/src/@app' },
        { find: '@config', replacement: '/src/@config' },
        { find: '~sample', replacement: '/src/~sample' },
        { find: '~nearme', replacement: '/src/~nearme' },
      ],
    },
  });

export default createViteConfig(false);
