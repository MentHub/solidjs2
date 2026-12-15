import { getRequestEvent, isServer } from '@solidjs/web';

type IntlSource = {
  locale: () => TLanguageISO;
  timeZone: () => TTimezoneISO;
};

export type RequestIntl = { locale: TLanguageISO; timeZone: TTimezoneISO };

/**
 * Browser: the locale and timezone the server rendered this page with
 * (`<html lang data-tz>`, see Document.tsx). Read only on server-rendered
 * pages (the hydration bootstrap `_$HY` is present): hydration must format
 * exactly like the server did. `undefined` for CSR builds.
 */
export const renderedIntl: RequestIntl | undefined = (() => {
  if (isServer || !('_$HY' in window)) return undefined;
  const html = document.documentElement;
  return html.lang && html.dataset.tz
    ? { locale: html.lang, timeZone: html.dataset.tz }
    : undefined;
})();

let intl: IntlSource = {
  locale: () => renderedIntl?.locale || navigator.language || 'en',
  timeZone: () =>
    renderedIntl?.timeZone || Intl.DateTimeFormat().resolvedOptions().timeZone,
};

/**
 * Registers the source of the display locale and default timezone.
 * @config must not import app stores, so the store registers itself here (same
 * pattern as `initI18n`). Pass reactive getters (store reads) so formatted
 * output re-renders when the language or timezone changes. Browser only: the
 * server always uses {@link initRequestIntl}.
 */
export const initIntl = (getters: IntlSource) => {
  intl = getters;
};

// ── server: one locale/timezone per request ────────────────────────────────

const SERVER_FALLBACK: RequestIntl = { locale: 'en', timeZone: 'UTC' };
let resolveRequest: ((request: Request) => RequestIntl) | undefined;
// resolved once per request, dropped with it
const perRequest = new WeakMap<Request, RequestIntl>();

/**
 * Server: registers how a request maps to its locale and timezone (URL,
 * headers). @app supplies the rules; @config only applies them. Module
 * state can't hold this: one server instance renders every request.
 */
export const initRequestIntl = (resolve: (request: Request) => RequestIntl) => {
  resolveRequest = resolve;
};

const requestIntl = (): RequestIntl => {
  const request = getRequestEvent()?.request;
  if (!request || !resolveRequest) return SERVER_FALLBACK;
  let value = perRequest.get(request);
  if (!value) perRequest.set(request, (value = resolveRequest(request)));
  return value;
};

export const intlLocale = () =>
  isServer ? requestIntl().locale : intl.locale();
export const intlTimeZone = () =>
  isServer ? requestIntl().timeZone : intl.timeZone();
