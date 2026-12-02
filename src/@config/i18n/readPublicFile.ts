/**
 * Reads a file served from the public folder (`path` relative to it, e.g.
 * `locales/en/app.json`). Resolves `undefined` when it is missing.
 *
 * - Server: read from disk, since SSR has no origin to fetch from. The
 *   folder is `public` in dev and `dist/client` in a build; override it with
 *   the `PUBLIC_DIR` env var.
 * - Client: `fetch` from `window.assets` (CDN base) or the same origin. Uses
 *   the global `fetch`, so hydration replays don't send it twice.
 */
export const readPublicFile = async (
  path: string
): Promise<string | undefined> => {
  // `path` can carry URL params: never let it leave the public folder
  if (path.includes('..') || path.includes('\\') || path.startsWith('/'))
    return;

  if (import.meta.env.SSR) {
    // variable specifier: keeps node:fs out of the client graph
    const fsModule = 'node:fs/promises';
    const { readFile } = await import(/* @vite-ignore */ fsModule);
    const env = (globalThis as any).process?.env ?? {};
    const root =
      env.PUBLIC_DIR ?? (import.meta.env.DEV ? 'public' : 'dist/client');
    try {
      return await readFile(`${root}/${path}`, 'utf8');
    } catch {
      return;
    }
  }

  try {
    const response = await fetch(`${window.assets ?? ''}/${path}`);
    return response.ok ? await response.text() : undefined;
  } catch {
    return;
  }
};
