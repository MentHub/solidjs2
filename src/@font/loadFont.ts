import { injectStyle } from '@config/solidjs';
import '@font/fonts'; // compile subsetFontIndex making fontRegistry[font] work
import { unicodeSubset, UnicodeSubset } from '@app/locale';
import { _warn } from '@app/utils/_log';
import { fontRegistry } from '@font/fontRegistry';
import { FontStyle } from '@font/types';

type LoadFontProps = {
  font: string;
  style: FontStyle;
  weight: number;
  subset: UnicodeSubset;
};

export const loadFont = ({ font, style, weight, subset }: LoadFontProps) => {
  const fontConfig = fontRegistry[font];
  if (!fontConfig) {
    _warn(`[loadFont] Font "${font}" is not defined in fontRegistry.`);
    return;
  }

  if (!fontConfig.style.includes(style)) {
    _warn(`[loadFont] Style "${style}" is not available for font "${font}".`);
    return;
  }

  if (fontConfig.type === 'static' && !fontConfig.weight.includes(weight)) {
    _warn(`[loadFont] Weight "${weight}" is not available for font "${font}".`);
    return;
  }

  if (!fontConfig.subset.includes(subset)) {
    _warn(`[loadFont] Subset "${subset}" is not defined for font "${font}".`);
    return;
  }

  if (fontConfig.type === 'static') {
    const id = `${font}-${subset}-${weight}-${style}`;

    const src = fontConfig.src({ subset, weight, style });
    const unicodeRange = unicodeSubset[subset];
    const css = `
        @font-face {
          font-family: '${font}';
          font-style: ${style};
          font-display: swap;
          font-weight: ${weight};
          src: url('${src}') format('woff2');
          unicode-range: ${unicodeRange};
        }
      `;

    injectFontCss(id, css);
  } else {
    const id = `${font}-${subset}-${style}`;

    const wght = fontConfig.wght;
    const src = fontConfig.src({ subset: subset, style: style });
    const unicodeRange = unicodeSubset[subset];

    const css = `
        @font-face {
          font-family: '${font}';
          font-style: ${style};
          font-display: swap;
          font-weight: ${wght};
          src: url('${src}') format('woff2-variations');
          unicode-range: ${unicodeRange};
        }
      `;

    injectFontCss(id, css);
  }
};

const injectFontCss = (id: string, css: string) => injectStyle(id, css);
