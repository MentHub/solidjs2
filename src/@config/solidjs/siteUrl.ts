import { getRequestEvent, isServer } from '@solidjs/web';

/**
 * Public origin of the site (`https://example.com`, no trailing slash).
 *
 * `VITE_APP_URL` wins when set: behind a proxy or CDN the server sees an
 * internal origin, and head tags built from it would differ between SSR and
 * hydration. Otherwise the request's origin (SSR) or `location.origin` (CSR).
 */
export const siteOrigin = (): string => {
  const configured = import.meta.env.VITE_APP_URL as string | undefined;
  if (configured) return configured.replace(/\/+$/, '');
  if (!isServer) return location.origin;
  const event = getRequestEvent();
  return event ? new URL(event.request.url).origin : '';
};

/** `path` (`/near-me/…?l=fr`) as an absolute URL on {@link siteOrigin}. */
export const absoluteUrl = (path: string): string =>
  `${siteOrigin()}${path.startsWith('/') ? path : `/${path}`}`;
