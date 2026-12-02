import { ft, z } from '@schema/zod';

export const ZLanguageHelper = z.enum(
  ['en', 'zh', 'es', 'fr', 'pt', 'ru', 'id', 'ja', 'de'],
  {
    error: () => ({ message: ft('schema.language.invalid') }),
  }
);
