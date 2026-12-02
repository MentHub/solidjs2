import z, { ZodType } from 'zod';

export const validateJsonStringSchema = <T extends ZodType>(
  schema: T,
  jsonString: string | null
): z.infer<T> | undefined => {
  if (jsonString) {
    try {
      const json = JSON.parse(jsonString);
      schema.parse(json);
      return json;
    } catch (e) {
      return;
    }
  }
  return;
};

export const validateJsonSchema = <T extends ZodType>(
  schema: T,
  json: any | null
): z.infer<T> | undefined => {
  if (json) {
    try {
      schema.parse(json);
      return json;
    } catch (e) {
      return;
    }
  }
  return;
};
