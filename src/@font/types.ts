import { subsetFontIndex } from '@font/fonts';
import { UnicodeSubset } from '@app/locale';

export type FontRegistry = {
  <N extends string>(name: N, font: FontDefinition): N;
} & Record<string, FontDefinition>;

type FontDefinition = (
  | {
      type: 'static';
      weight: number[];
      src: (props: StaticFontSrcProps) => string;
    }
  | {
      type: 'variable';
      wght: string;
      src: (props: VariableFontSrcProps) => string;
    }
) & {
  subset: UnicodeSubset[];
  style: FontStyle[];
};
export type FontStyle = 'normal' | 'italic';
type StaticFontSrcProps = {
  subset: UnicodeSubset;
  weight: number;
  style: FontStyle;
};
type VariableFontSrcProps = { subset: UnicodeSubset; style: FontStyle };

export type TypographySubsetCss = {
  [K in keyof SubsetFontList]: {
    font?: TypographyFontTuple<K>;
    css?: CSSAttribute;
  };
};

type SubsetFontList = typeof subsetFontIndex;

type TypographyFontTuple<Subset extends UnicodeSubset> =
  | [SubsetFontList[Subset][number], FontStyle, number];

/** A css() style object. */
export type CSSAttribute = Record<string, any>;
