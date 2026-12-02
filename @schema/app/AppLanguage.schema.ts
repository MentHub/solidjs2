import { ZLanguageHelper } from '@schema/helper/language.helper';
import { InferSchema, object } from '@schema/zod';

export const ZAppLanguageUpdateLanguage = {
  req: object({
    body: object({
      language: ZLanguageHelper,
    }),
  }),
  res: object(),
};
export type TAppLanguageUpdateLanguage = InferSchema<
  typeof ZAppLanguageUpdateLanguage
>;
