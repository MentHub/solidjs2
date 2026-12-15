import { useNavigate } from '@solidjs/router';
import { httpHeader, httpStatus, isServer } from '@solidjs/web';
import { onSettled, untrack } from 'solid-js';

/**
 * Render to send the visitor to `href` (a path, query included).
 *
 * - SSR: a real HTTP redirect (`status`, default 302) as long as the
 *   response head has not been sent yet: render it outside any `<Loading>`,
 *   or under one whose data is read with `deferStream`
 *   (`createHandleApiResource`: `ssr: true`). After the first flush the stream
 *   can only fall back to a client-side redirect script.
 * - CSR: replaces the current history entry once the render settles.
 *
 * Use 301 for a permanent move (wrong slug → canonical URL), 302 for a
 * temporary one (login required).
 */
export const Redirect = (props: {
  href: string;
  status?: 301 | 302 | 303 | 307 | 308;
}) => {
  // a redirect is decided once, where it renders
  const href = untrack(() => props.href);
  if (isServer) {
    httpStatus(untrack(() => props.status) ?? 302);
    httpHeader('Location', href);
  } else {
    const navigate = useNavigate();
    onSettled(() => navigate(href, { replace: true }));
  }
  return null;
};
