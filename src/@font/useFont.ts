import { AppStore } from '@app/data/store/App.store';
import { untrack } from '@config/solidjs';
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

  // read once (not tracked): the fonts are loaded for the language's subsets
  // at the time of the call; untracked, so calling it while a component
  // renders doesn't warn (STRICT_READ_UNTRACKED)
  const currentSubsets = untrack(() => [...appStore.state.i18n.subset]);
  for (const subset of currentSubsets) {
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
