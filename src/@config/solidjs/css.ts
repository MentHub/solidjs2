import { isServer } from '@solidjs/web';
import { css as gooberCss } from 'goober';
import { sharedConfig } from 'solid-js/internal';

type Css = typeof gooberCss;

// The streaming renderer's asset hook. Internal Solid API: an inline style
// registered here lands in the initial <head>, or — when registered while a
// <Loading> boundary renders — in that boundary's streamed chunk, ahead of
// its markup. Entries are deduped per render by `id`.
type RenderContext = {
  registerAsset?: (
    type: 'inline-style',
    value: { id: string; content: string }
  ) => void;
};

/**
 * SSR: goober writes into one process-wide string that nothing sends, and
 * that every request would share and grow. Here each call writes into its
 * own scratch sheet instead (goober re-appends a cached rule to any sheet
 * that lacks it), and the rule is handed to the current render. Called
 * outside a render, the rule is dropped: the client inserts it anyway.
 */
const serverCss = function (...args: Parameters<Css>) {
  const sheet = { data: '' };
  const className = gooberCss.apply(
    { target: sheet } as unknown as ThisParameterType<Css>,
    args
  );
  const ctx = sharedConfig.context as RenderContext | undefined;
  if (sheet.data)
    ctx?.registerAsset?.('inline-style', {
      id: `goober-${className}`,
      content: sheet.data,
    });
  return className;
} as Css;

/**
 * goober `css()`. Client: rules go into the `#_goober` <style> as usual (the
 * server's copies stay; duplicate rules are harmless).
 */
export const css: Css = isServer ? serverCss : gooberCss;

/**
 * A `<style>` for global CSS that is not a goober class (`@font-face`…),
 * added once per `id`. SSR: into the current render's head (dropped outside
 * a render). Browser: appended to `document.head`.
 */
export const injectStyle = (id: string, content: string) => {
  if (isServer) {
    const ctx = sharedConfig.context as RenderContext | undefined;
    ctx?.registerAsset?.('inline-style', { id, content });
    return;
  }
  // the server's copy carries `data-asset="<id>"`
  if (
    document.getElementById(id) ||
    document.querySelector(`[data-asset="${id}"]`)
  )
    return;
  const styleEl = document.createElement('style');
  styleEl.id = id;
  styleEl.textContent = content;
  document.head.appendChild(styleEl);
};
