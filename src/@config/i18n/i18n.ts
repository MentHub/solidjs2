import {
  createMemo,
  createRoot,
  runWithOwner,
  createSignal,
  isServer,
} from '@config/solidjs';
import { intlLocale, renderedIntl } from '@config/intl';
import { sharedConfig } from 'solid-js/internal';
import { getLocaleFile } from './getLocaleFile';

// Flat `{ "<namespace>.<rest>": "text" }`, one file per namespace:
// public/locales/<ln>/<namespace>.json (written by `bun run synci18n`).
type Dict = Record<string, string>;

// Module scope is shared by every SSR request: it only ever holds the
// immutable locale files, never per-user state.
const { clientLanguage, showLanguage, version, bump } = createRoot(() => {
  // A server-rendered page starts in the language the server rendered. In
  // CSR it is unknown until the app decides (saved choice, browser
  // languages) and calls setLanguage(): nothing loads before that.
  const [clientLanguage, showLanguage] = createSignal<TLanguageISO | undefined>(
    renderedIntl?.locale
  );
  const [version, setVersion] = createSignal(0);
  return {
    clientLanguage,
    showLanguage,
    version,
    bump: () => setVersion((v) => v + 1),
  };
});

/**
 * The language on screen. Server: this request's language (`?l=`, via
 * `initRequestIntl`), never shared between requests.
 */
export const language = (): TLanguageISO =>
  isServer ? intlLocale() : clientLanguage() ?? 'en';

/** Shown while a namespace loads: keeps the line's height. */
const BLANK = '\u00A0';

const dicts: Record<string, Dict> = {};
const loads: Record<string, Promise<Dict>> = {};
/** Namespaces t() has rendered on this client: preloaded on a switch. */
const usedNamespaces = new Set<string>();

const loadNamespace = (ln: TLanguageISO, ns: string): Promise<Dict> => {
  const nsKey = `${ln}:${ns}`;
  // already here: loaded before, or sent with the page by the server
  const ready = dicts[nsKey] ?? fromServer(nsKey);
  if (ready) return (loads[nsKey] ??= Promise.resolve(ready));
  return (loads[nsKey] ??= getLocaleFile(ln, `${ns}.json`).then((text) => {
    let dict: Dict = {};
    try {
      if (text) dict = JSON.parse(text);
    } catch {}
    dicts[nsKey] = dict;
    // re-run every t() that rendered blank text for this namespace
    if (!isServer) bump();
    return dict;
  }));
};

// Server, first use of a namespace: an async memo the render waits on. It
// is created outside the component tree (no owner), so it takes no
// hydration key and is not serialized: the first render after a start
// hydrates exactly like the later ones. One per namespace, shared by the
// requests that arrive while the file is read.
const serverLoads: Record<string, () => Dict> = {};
const serverLoad = (ln: TLanguageISO, ns: string) =>
  (serverLoads[`${ln}:${ns}`] ??= runWithOwner(null, () =>
    createMemo(() => loadNamespace(ln, ns))
  ));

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
 * Show `ln`: the namespaces on screen are loaded first, and until they land
 * the text keeps the old language (or stays blank, before the first call in
 * CSR). Cheap when nothing changes: dictionaries load once.
 */
export const setLanguage = async (ln: TLanguageISO) => {
  await Promise.all([...usedNamespaces].map((ns) => loadNamespace(ln, ns)));
  showLanguage(ln);
  if (!isServer) document.documentElement.lang = ln;
};

// Server to browser: each namespace a page renders travels inside the
// page's hydration data (`_$HY.r["i18n:<ln>:<ns>"]`), once per render, next
// to the markup that uses it. The browser so hydrates with the server's
// exact text and never downloads namespaces the page does not use.
type RenderContext = { serialize?: (id: string, value: unknown) => void };
const sentByRender = new WeakMap<object, Set<string>>();

const sendToBrowser = (nsKey: string, dict: Dict) => {
  const ctx = sharedConfig.context as RenderContext | undefined;
  if (!ctx?.serialize) return;
  let sent = sentByRender.get(ctx);
  if (!sent) sentByRender.set(ctx, (sent = new Set()));
  if (sent.has(nsKey)) return;
  sent.add(nsKey);
  ctx.serialize(`i18n:${nsKey}`, dict);
};

const fromServer = (nsKey: string): Dict | undefined => {
  const registry = (globalThis as { _$HY?: { r?: Record<string, unknown> } })
    ._$HY?.r;
  const dict = registry?.[`i18n:${nsKey}`] as Dict | undefined;
  if (dict) dicts[nsKey] = dict;
  return dict;
};

/**
 * Translate `key` (`<namespace>.<rest>`); `{{name}}` placeholders take
 * `params`. Missing key: `{key}`.
 *
 * Server: a namespace is read from disk the first time a render needs it
 * (that render waits for it, suspending the nearest `<Loading>`), then kept
 * for every later request, so `t()` answers synchronously from then on. The
 * namespaces a page renders are sent with it, so hydration never waits and
 * renders the same text.
 *
 * Browser: a namespace it does not have yet (a client navigation, CSR)
 * renders `&nbsp;` and fills in when its file lands; in CSR nothing loads
 * until the language is known.
 */
export const t = (key?: string, params?: Record<string, unknown>): string => {
  if (!key) return '';
  const ns = key.split('.')[0];

  if (isServer) {
    const ln = intlLocale();
    const nsKey = `${ln}:${ns}`;
    const dict = dicts[nsKey] ?? serverLoad(ln, ns)();
    sendToBrowser(nsKey, dict);
    return translate(dict, key, params);
  }

  usedNamespaces.add(ns);
  version(); // re-run when a namespace lands
  const ln = clientLanguage();
  if (!ln) return BLANK; // CSR: setLanguage() loads what was used here
  const nsKey = `${ln}:${ns}`;
  const dict = dicts[nsKey] ?? fromServer(nsKey);
  if (!dict) {
    void loadNamespace(ln, ns);
    return BLANK;
  }
  return translate(dict, key, params);
};
