import { fontRegistry } from '@font/fontRegistry';

export const inter = fontRegistry('inter', {
  type: 'variable',
  subset: ['latin', 'latin-ext'],
  style: ['normal', 'italic'],
  wght: '100 900',
  src: ({ subset, style }) =>
    `https://cdn.jsdelivr.net/fontsource/fonts/inter:vf@latest/${subset}-wght-${style}.woff2`,
});
