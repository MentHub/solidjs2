import solid from '@solidjs/vite-plugin';
import { readFileSync, rmSync } from 'node:fs';
import { defineConfig, type Plugin } from 'vite';
import { webAppFiles } from './webAppFiles.ts';

/**
 * Shared config for both rendering modes.
 * - `ssr: false` (this file, CSR): no index.html and no mount file — the
 *   plugin generates the entries around src/App.tsx (wrapped in
 *   src/Document.tsx) and `vite build` prerenders the shell into a purely
 *   static build/.
 * - `ssr: true` (vite.config.ssr.ts, SSR): pages stream from the server and
 *   hydrate; `vite build` emits the browser files to build/client and the
 *   server bundle to build/server.
 * - Capacitor apps (`platform`): CSR into build-app/.
 *
 * Web builds carry no Capacitor plugin code: every `@capacitor/*` /
 * `@capgo/*` import sits behind `if (__CAPACITOR__)`, compiled out here.
 * The packages are external in web builds, and the build fails if one is
 * still imported (see `webWithoutCapacitor`).
 */

/**
 * Every Capacitor package in package.json: app builds only. Add a new
 * Capacitor plugin here too (web builds fail until it is listed).
 */
const CAPACITOR_PACKAGES = [
  // runtime and plugins
  '@capacitor/core',
  '@capacitor/app',
  '@capacitor/device',
  '@capacitor/local-notifications',
  '@capacitor/preferences',
  '@capacitor/share',
  '@capgo/inappbrowser',
  // native platforms and tooling (never imported by app code)
  '@capacitor/android',
  '@capacitor/ios',
  '@capacitor/cli',
  '@capacitor/assets',
];

/** `@capacitor/core` or a subpath of it (`@capacitor/core/…`). */
const isCapacitorImport = (id: string) =>
  CAPACITOR_PACKAGES.some((name) => id === name || id.startsWith(`${name}/`));

/** package.json Capacitor packages missing from CAPACITOR_PACKAGES. */
const unlistedCapacitorPackages = () => {
  const pkg = JSON.parse(
    readFileSync(new URL('../package.json', import.meta.url), 'utf8')
  ) as Record<string, Record<string, string> | undefined>;
  return Object.keys({ ...pkg.dependencies, ...pkg.devDependencies }).filter(
    (name) =>
      /^@(capacitor|capgo)\//.test(name) && !CAPACITOR_PACKAGES.includes(name)
  );
};

/**
 * Web builds (CSR, SSR): never bundle a Capacitor plugin. The packages are
 * external, so one can't slip into a chunk; an import that is still there
 * once `__CAPACITOR__` is compiled out (not behind `if (__CAPACITOR__)`)
 * fails the build.
 */
const webWithoutCapacitor = (): Plugin => ({
  name: 'web-without-capacitor',
  apply: 'build',
  config: () => {
    const unlisted = unlistedCapacitorPackages();
    if (unlisted.length)
      throw new Error(
        `[web-without-capacitor] add ${unlisted.join(
          ', '
        )} to CAPACITOR_PACKAGES (.config/vite.config.ts)`
      );
    return {
      build: { rollupOptions: { external: isCapacitorImport } },
    };
  },
  generateBundle(_, bundle) {
    for (const chunk of Object.values(bundle)) {
      if (chunk.type !== 'chunk') continue;
      const found = [...chunk.imports, ...chunk.dynamicImports].filter(
        isCapacitorImport
      );
      if (found.length)
        this.error(
          `${found.join(', ')} imported in a web build (${
            this.environment.name
          }: ${chunk.fileName}). ` +
            'Capacitor plugins are app-only: import them inside `if (__CAPACITOR__) { … }`.'
        );
    }
  },
});

export const createViteConfig = (
  ssr: boolean,
  // Capacitor app build: always CSR (`ssr: false`), into build-app/
  // (capacitor.config.ts `webDir`)
  platform?: 'android' | 'ios'
) =>
  defineConfig(({ mode }) => ({
    define: {
      // web build: the Capacitor (android / ios) code paths are compiled out
      __ANDROID__: platform === 'android',
      __IOS__: platform === 'ios',
      __CAPACITOR__: !!platform,
      __TEST__: mode !== 'prod',
      __PROD__: mode === 'prod',
      // SSR build (server-rendered pages); false for CSR and the apps
      __SSR__: ssr,
    },
    plugins: [
      // `extensions` makes @solidjs/vite-plugin also compile the `?pick=` route
      // modules the fileRoutes plugin emits (their ids end in a query string).
      solid({
        start: {
          // browser setup awaited before the app renders (preferences)
          clientSetup: './src/client-setup.ts',
        },
        ssr,
        extensions: ['.jsx', '.tsx'],
        diagnostics: false,
      }),
      // SSR: /.web-app-manifest.json and /.web-app-origin-association
      ssr && webAppFiles(mode),
      !platform && webWithoutCapacitor(),
      // output folders; after solid's config hook, which sets dist/client and
      // dist/server (also for `vite preview`)
      {
        name: 'out-dir',
        enforce: 'post' as const,
        config: (_, env) => {
          // SSR writes build/client + build/server: clear the whole folder
          // first, or a previous CSR build's files would stay beside them
          // (a CSR build empties build/ itself)
          if (ssr && env.command === 'build' && !env.isPreview)
            rmSync(new URL('../build', import.meta.url), {
              recursive: true,
              force: true,
            });
          const client = platform
            ? 'build-app'
            : ssr
            ? 'build/client'
            : 'build';
          return {
            build: { outDir: client, emptyOutDir: true },
            environments: {
              client: { build: { outDir: client, emptyOutDir: true } },
              ssr: {
                build: {
                  // CSR / apps: the plugin builds a server bundle only to
                  // prerender index.html, then deletes it (dist/server would
                  // leave an empty dist/ behind)
                  outDir: ssr
                    ? 'build/server'
                    : 'node_modules/.solid-prerender',
                  emptyOutDir: true,
                },
              },
            },
          };
        },
      },
    ],
    server: {
      port: 3050,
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
        { find: '@font', replacement: '/src/@font' },
        { find: '~app', replacement: '/src/~app' },
        { find: '~account', replacement: '/src/~account' },
        { find: '~activities', replacement: '/src/~activities' },
        { find: '~nearme', replacement: '/src/~nearme' },
      ],
    },
  }));

export default createViteConfig(false);
