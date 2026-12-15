import { htmlEscape } from '@app/utils/htmlEscape';
import { t } from '@config/i18n';
import {
  createEffect,
  createMemo,
  createSignal,
  css,
  onCleanup,
  onBrowser,
  Show,
} from '@config/solidjs';

function formatText(text: string) {
  return htmlEscape(text)
    .replace(/\*{1,2}(.*?)\*{1,2}/g, '<strong>$1</strong>')
    .replace(/(https?:\/\/[^\s<>"']+)/gi, (match) => {
      const url = match.replace(/[.,;:!?)\]}]+$/, '');
      return `<a href='${url}' target='_blank' rel='noopener'>${url}</a>`;
    });
}

type Props = {
  text: string;
  maxLines?: number;
  class?: string;
};

export function ReadMoreText(props: Props) {
  const [expanded, setExpanded] = createSignal(false);
  const [overflowing, setOverflowing] = createSignal(false);
  // follows the text (resets when it changes); measuring narrows it
  const [cutLength, setCutLength] = createSignal(() => props.text.length);
  const useLineClamp = () =>
    props.maxLines == null || Number.isFinite(props.maxLines);
  const maxLines = () =>
    Math.max(1, props.maxLines == null ? 4 : props.maxLines);

  const fullHtml = createMemo(() => formatText(props.text));
  const visibleHtml = createMemo(() =>
    formatText(props.text.slice(0, cutLength()))
  );

  let contentRef: HTMLElement | undefined;
  let textRef: HTMLElement | undefined;
  let observer: ResizeObserver | undefined;

  const applyClamp = (el: HTMLElement) => {
    const styles = getComputedStyle(el);
    let lineHeight = parseFloat(styles.lineHeight);
    if (!Number.isFinite(lineHeight) || lineHeight <= 0) {
      lineHeight = parseFloat(styles.fontSize) * 1.2;
    }
    const limit = Math.ceil(maxLines() * lineHeight);
    el.style.maxHeight = `${limit}px`;
    el.style.overflow = 'hidden';
    return limit;
  };

  const removeClamp = (el: HTMLElement) => {
    el.style.maxHeight = '';
    el.style.overflow = '';
  };

  const measureOverflow = () => {
    const el = contentRef;
    const span = textRef;
    if (!el || !span) return;
    if (!useLineClamp()) {
      removeClamp(el);
      setCutLength(props.text.length);
      setOverflowing(false);
      return;
    }
    if (expanded()) {
      removeClamp(el);
      setCutLength(props.text.length);
      return;
    }

    const limit = applyClamp(el);
    span.innerHTML = fullHtml();
    if (el.scrollHeight <= limit) {
      setCutLength(props.text.length);
      setOverflowing(false);
      return;
    }

    setOverflowing(true);
    const full = props.text;
    const fits = (n: number) => {
      span.innerHTML = formatText(full.slice(0, n));
      return el.scrollHeight <= limit;
    };

    let lo = 0;
    let hi = full.length;
    while (lo < hi) {
      const mid = Math.ceil((lo + hi) / 2);
      if (fits(mid)) lo = mid;
      else hi = mid - 1;
    }
    setCutLength(lo);
  };

  onBrowser(() => {
    observer = new ResizeObserver(measureOverflow);
    queueMicrotask(() => {
      if (contentRef) observer?.observe(contentRef);
    });
  });
  onCleanup(() => observer?.disconnect());

  createEffect(
    () => [props.text, expanded()],
    () => queueMicrotask(measureOverflow)
  );

  return (
    <readmoretext class={props.class}>
      <readmoretextcontent
        ref={contentRef}
        class={css({
          display: 'block',
          '& a': {
            color: '#9da3ae',
            textDecoration: 'underline',
          },
          '& strong': {
            fontWeight: 600,
          },
        })}
      >
        <span
          ref={textRef}
          // escaped by formatText (htmlEscape), then links/line breaks added
          // eslint-disable-next-line solid/no-innerhtml
          innerHTML={visibleHtml()}
          class={css({
            wordBreak: 'break-word',
            overflowWrap: 'anywhere',
            whiteSpace: 'pre-wrap',
          })}
        />
      </readmoretextcontent>
      <Show when={overflowing()}>
        <readmoretoggle
          class={[css({
            display: 'inline-block',
            marginTop: '6px',
            color: '#9da3ae',
            cursor: 'pointer',
            fontSize: '13px',
            whiteSpace: 'nowrap',
          }), { click: true }]}
          onClick={() => setExpanded(!expanded())}
        >
          {expanded() ? t('app.show_less') : t('app.show_more')}
        </readmoretoggle>
      </Show>
    </readmoretext>
  );
}
