import { ft, z } from '@schema/zod';

export const ZUrlHelper = z.string().url({ message: ft('schema.url.invalid') });
