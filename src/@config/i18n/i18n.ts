import {
  createMemo,
  createRoot,
  createSignal,
  isHydrating,
  isServer,
} from '@config/solidjs';
import { readPublicFile } from './readPublicFile';

// Flat `{ "<namespace>.<rest>": "text" }`, one file per namespace:
// public/locales/<ln>/<namespace>.json (written by `bun run synci18n`).
type Dict = Record<string, string>;

// Module scope is shared by every SSR request: it only ever holds the
// immutable locale files, never per-user state.
const { language, showLanguage, version, bump } = createRoot(() => {
  const [language, showLanguage] = createSignal<TLanguageISO>('en');
  const [version, setVersion] = createSignal(0);
  return {
    language,
    showLanguage,
    version,
    bump: () => setVersion((v) => v + 1),
  };
});

/** The language on screen. */
export { language };

const dicts: Record<string, Dict> = {};
const loads: Record<string, Promise<Dict>> = {};
/** Namespaces t() has rendered on this client: preloaded on a switch. */
const usedNamespaces = new Set<string>();

const loadNamespace = (ln: TLanguageISO, ns: string): Promise<Dict> => {
  const nsKey = `${ln}:${ns}`;
  return (loads[nsKey] ??= readPublicFile(`locales/${ln}/${ns}.json`).then(
    (text) => {
      let dict: Dict = {};
      try {
        if (text) dict = JSON.parse(text);
      } catch {}
      dicts[nsKey] = dict;
      // re-run every t() that rendered blank text for this namespace
      if (!isServer) bump();
      return dict;
    }
  ));
};

const translate = (
  dict: Dict,
  key: string,
  params?: Record<string, unknown>
) => {
  const template = dict[key];
  if (!template) return `{${key}}`;
  if (!params) return template;
  return template.replace(/{{\s*(\w+)\s*}}/g, (_, name: string) =>
    String(params[name] ?? '')
  );
};

/**
 * Switch language without a loading state: the namespaces on screen are
 * loaded first and the text keeps the old language until they land.
 */
export const setLanguage = async (ln: TLanguageISO) => {
  await Promise.all([...usedNamespaces].map((ns) => loadNamespace(ln, ns)));
  showLanguage(ln);
};

/**
 * Translate `key` (`<namespace>.<rest>`); `{{name}}` placeholders take
 * `params`. Missing key → `{key}`.
 *
 * - SSR + hydration: suspends until the namespace is loaded, so the
 *   nearest `<Loading>` waits. Each call is an async memo: its result is
 *   serialized (the shared dictionary object only once) and hydration
 *   adopts it without a request.
 * - CSR: never suspends. A namespace's first load renders blank text
 *   (`&nbsp;`) and fills in when it lands; see {@link setLanguage}.
 */
export const t = (key?: string, params?: Record<string, unknown>): string => {
  if (!key) return '';
  const ns = key.split('.')[0];
  const ln = language();

  if (isServer || isHydrating()) {
    // A fresh promise per call: Solid reads an already-settled promise as a
    // sync value and skips serializing it, which would leave hydration
    // without the server's answer once the server cache is warm.
    // `deferStream`: translated text (and head tags built from it) is part
    // of the initial HTML, never streamed in behind a fallback.
    const dict = createMemo(() => loadNamespace(ln, ns).then((d) => d), {
      deferStream: true,
    })();
    if (!isServer) {
      // adopted from the server: keep it for the client-side path
      const nsKey = `${ln}:${ns}`;
      usedNamespaces.add(ns);
      if (!dicts[nsKey]) {
        dicts[nsKey] = dict;
        loads[nsKey] = Promise.resolve(dict);
      }
    }
    return translate(dict, key, params);
  }

  usedNamespaces.add(ns);
  version();
  const dict = dicts[`${ln}:${ns}`];
  if (!dict) {
    void loadNamespace(ln, ns);
    return ' ';
  }
  return translate(dict, key, params);
};
