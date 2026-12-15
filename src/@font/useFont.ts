import { AppStore } from '@app/data/store/App.store';
import type { CSSAttribute } from '@font/types';
import { loadFont } from '@font/loadFont';
import { TypographySubsetCss } from '@font/types';

/**
 * @subset "latin" | "latin-ext" | "cyrillic"
 */
export const useFont = (
  subsets: Partial<TypographySubsetCss>
): CSSAttribute => {
  const { appStore } = AppStore;

  let style = {};

  for (const subset of appStore.state.i18n.subset) {
    if (subsets[subset]) {
      const { font, css } = subsets[subset];
      if (font) {
        const [fontFamily, fontStyle, fontWeight] = font;
        loadFont({
          font: fontFamily,
          style: fontStyle,
          weight: fontWeight,
          subset,
        });
        style = { ...style, fontFamily, fontStyle, fontWeight };
      }
      style = { ...style, ...css };
    }
  }

  return style;
};
