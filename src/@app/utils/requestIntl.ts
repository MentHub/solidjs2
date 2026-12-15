import { DEFAULT_LANGUAGE, DEFAULT_TIMEZONE, isAppLocale } from '@app/locale';
import { initRequestIntl } from '@config/intl';

const isTimeZone = (timeZone: string | null): timeZone is TTimezoneISO => {
  if (!timeZone) return false;
  try {
    new Intl.DateTimeFormat('en', { timeZone });
    return true;
  } catch {
    return false;
  }
};

/**
 * SSR: each request renders in its own language and timezone.
 * - language: `?l=`, else the default. Never `Accept-Language`: a CDN may
 *   serve this HTML to anyone, so it must depend on the URL only. The
 *   browser switches to the visitor's language once the page is live.
 * - timezone: Cloudflare's `cf-timezone` (from the visitor's IP; turn on
 *   "Add visitor location headers"), else {@link DEFAULT_TIMEZONE}
 *
 * Header values come from the client, so both are validated.
 */
export const registerRequestIntl = () =>
  initRequestIntl((request) => {
    const timeZone = request.headers.get('cf-timezone');
    const l = new URL(request.url).searchParams.get('l');
    return {
      locale: isAppLocale(l) ? l : DEFAULT_LANGUAGE,
      timeZone: isTimeZone(timeZone) ? timeZone : DEFAULT_TIMEZONE,
    };
  });
