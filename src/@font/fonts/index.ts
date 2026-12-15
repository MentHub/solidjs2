import { UnicodeSubset } from '@app/locale';
import { inter } from './inter.font';
import { poppins } from './poppins.font';
import { roboto } from './roboto.font';

export const subsetFontIndex = {
  latin: [inter, poppins, roboto] as const,
  'latin-ext': [inter, poppins, roboto] as const,
} satisfies Record<UnicodeSubset, readonly string[]>;
