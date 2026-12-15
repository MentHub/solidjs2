import { fontRegistry } from '@font/fontRegistry';

export const poppins = fontRegistry('poppins', {
  type: 'static',
  subset: ['latin', 'latin-ext'],
  style: ['normal', 'italic'],
  weight: [100, 200, 300, 400, 500, 600, 700, 800, 900],
  src: ({ subset, weight, style }) =>
    `https://cdn.jsdelivr.net/fontsource/fonts/poppins@latest/${subset}-${weight}-${style}.woff2`,
});
