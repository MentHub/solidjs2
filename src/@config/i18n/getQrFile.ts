/**
 * Reads `public/qr/<ln>/<path>` (written by `bun run getqr`). Resolves
 * `undefined` when it is missing or, with `json`, not valid JSON.
 *
 * - Server: read from disk, since SSR has no origin to fetch from. The
 *   folder is `public` in dev and `build/client` in a build; override it with
 *   the `PUBLIC_DIR` env var.
 * - Client: `fetch` from `window.assets` (CDN base) or the same origin. Uses
 *   the global `fetch`, so hydration replays don't send it twice.
 */
export async function getQrFile<T>(
  ln: TLanguageISO,
  path: string,
  json: true
): Promise<T | undefined>;

export async function getQrFile(
  ln: TLanguageISO,
  path: string,
  json?: false
): Promise<string | undefined>;

export async function getQrFile<T>(
  ln: TLanguageISO,
  path: string,
  json?: boolean
): Promise<T | string | undefined> {
  const text = await readQrFile(ln, path);
  if (!json || text === undefined) return text;
  try {
    return JSON.parse(text) as T;
  } catch {
    return;
  }
}

const readQrFile = async (
  ln: TLanguageISO,
  path: string
): Promise<string | undefined> => {
  // `path` comes from the URL: never let it leave `qr/<ln>/`
  if (!isSafeSegment(ln) || !isSafePath(path)) return;
  const file = `qr/${ln}/${path}`;

  if (import.meta.env.SSR) {
    // variable specifier: keeps node:fs out of the client graph
    const fsModule = 'node:fs/promises';
    const { readFile } = await import(/* @vite-ignore */ fsModule);
    const env = (globalThis as any).process?.env ?? {};
    const root =
      env.PUBLIC_DIR ?? (import.meta.env.DEV ? 'public' : 'build/client');
    try {
      return await readFile(`${root}/${file}`, 'utf8');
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

const isSafeSegment = (segment: string) => /^[\w-]+$/.test(segment);
const isSafePath = (path: string) =>
  !!path &&
  !path.includes('..') &&
  !path.includes('\\') &&
  !path.startsWith('/');
