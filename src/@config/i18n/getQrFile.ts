import { readPublicFile } from './readPublicFile';

/**
 * Reads `public/qr/<ln>/<url>` (written by `bun run getqr`).
 * Resolves `undefined` when the file is missing or not valid JSON.
 */
export async function getQrFile<T>(
  url: string,
  ln: TLanguageISO,
  json: true
): Promise<T | undefined>;

export async function getQrFile(
  url: string,
  ln: TLanguageISO,
  json?: false
): Promise<string | undefined>;

export async function getQrFile<T>(
  url: string,
  ln: TLanguageISO,
  json?: boolean
): Promise<T | string | undefined> {
  const text = await readPublicFile(`qr/${ln}/${url}`);
  if (!json || text === undefined) return text;
  try {
    return JSON.parse(text) as T;
  } catch {
    return;
  }
}
