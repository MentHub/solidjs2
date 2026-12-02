import { z } from 'zod';

const object = z.object;
const array = z.array;
const string = z.string();
const number = z.number();
const boolean = z.boolean();
const any = z.any();

type InferSchema<T extends { req: z.ZodType | null; res: z.ZodType }> = {
  req: z.infer<T['req']> & {};
  res: z.infer<T['res']> & {};
};

const ft = (key: string): string => key;

export { any, array, boolean, ft, number, object, string, z, type InferSchema };
