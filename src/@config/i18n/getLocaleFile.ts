/**
 * Reads `public/locales/<ln>/<path>` (written by `bun run synci18n`).
 * Resolves `undefined` when it is missing.
 *
 * - Server: read from disk, since SSR has no origin to fetch from. The
 *   folder is `public` in dev and `build/client` in a build; override it with
 *   the `PUBLIC_DIR` env var.
 * - Client: `fetch` from `window.assets` (CDN base) or the same origin. Uses
 *   the global `fetch`, so hydration replays don't send it twice.
 */
export const getLocaleFile = async (
  ln: TLanguageISO,
  path: string
): Promise<string | undefined> => {
  // never let `ln` or `path` leave `locales/<ln>/`
  if (!isSafeSegment(ln) || !isSafePath(path)) return;
  const file = `locales/${ln}/${path}`;

  if (import.meta.env.SSR) {
    const { readFile } = await serverFs();
    try {
      return await readFile(`${publicDir()}/${file}`, 'utf8');
    } catch {
      return;
    }
  }

  try {
    const response = await fetch(`${window.assets ?? ''}/${file}`);
    return response.ok ? await response.text() : undefined;
  } catch {
    return;
  }
};

type ServerFs = {
  readFile: (path: string, encoding: 'utf8') => Promise<string>;
};

// variable specifier: keeps node:fs out of the client graph
const serverFs = (): Promise<ServerFs> => {
  const fsModule = 'node:fs/promises';
  return import(/* @vite-ignore */ fsModule);
};

const publicDir = (): string => {
  const env = (globalThis as any).process?.env ?? {};
  return env.PUBLIC_DIR ?? (import.meta.env.DEV ? 'public' : 'build/client');
};

const isSafeSegment = (segment: string) => /^[\w-]+$/.test(segment);
const isSafePath = (path: string) =>
  !!path &&
  !path.includes('..') &&
  !path.includes('\\') &&
  !path.startsWith('/');
