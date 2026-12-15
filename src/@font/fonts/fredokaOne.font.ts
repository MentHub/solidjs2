import { fontRegistry } from '@font/fontRegistry';

/** The homepage's hand-drawn headings (`hand`); Latin only (no other subsets). */
export const fredokaOne = fontRegistry('fredoka-one', {
  type: 'static',
  subset: ['latin'],
  style: ['normal'],
  weight: [400],
  src: ({ subset, weight, style }) =>
    `https://cdn.jsdelivr.net/fontsource/fonts/fredoka-one@latest/${subset}-${weight}-${style}.woff2`,
});
