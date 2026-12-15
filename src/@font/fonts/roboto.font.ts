import { fontRegistry } from '@font/fontRegistry';

export const roboto = fontRegistry('roboto', {
  type: 'variable',
  subset: ['latin', 'latin-ext'],
  style: ['normal', 'italic'],
  wght: '100 900',
  src: ({ subset, style }) =>
    ` https://cdn.jsdelivr.net/fontsource/fonts/roboto:vf@latest/${subset}-wght-${style}.woff2`,
});
