import type { SetStoreFunction } from './createStore';
import { ZodError, ZodType } from 'zod';
import { setStorePath } from './setStorePath';

export function validateRequestOrSetStoreError<T, R>(
  setStore: SetStoreFunction<T>,
  path: (string | number)[],
  request: R,
  schema: ZodType,
  options?: {
    keys?: string[];
    error?: Record<string, string>;
  }
) {
  let err = zodValidationErrors(request, schema, options?.keys);

  if (options?.error) err = { ...(err || {}), ...options.error };

  setStorePath(setStore, [...path, 'error', 'request'], err);
  setStorePath(setStore, [...path, 'isRequestError'], !!err);

  return err ? undefined : request;
}

export const zodValidationErrors = <V>(
  request: V,
  schema: ZodType,
  keys?: string[]
): Record<string, string | undefined> | undefined => {
  try {
    schema.parse(request);
    return undefined;
  } catch (err) {
    const errorDetails: Record<string, string> = {};
    if (keys) {
      let error = false;
      for (const issue of (err as ZodError).issues) {
        const path = issue.path.join('.') || 'root';
        if (keys.includes(path)) {
          error = true;
          errorDetails[path] = issue.message;
        }
      }
      return error ? errorDetails : undefined;
    } else {
      for (const issue of (err as ZodError).issues) {
        const path = issue.path.join('.') || 'root';
        errorDetails[path] = issue.message;
      }
      return errorDetails;
    }
  }
};
