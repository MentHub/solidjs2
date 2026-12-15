import type { Setter } from 'solid-js';

export const setSignalPath = <T>(
  setter: Setter<T>,
  path: string[],
  value: any
) => {
  setter((prev: T) => updateNested(prev, path, value));
};

const updateNested = (obj: any, path: string[], value: any): any => {
  if (path.length === 0) return value;

  const [key, ...rest] = path;
  return {
    ...obj,
    [key]: updateNested(obj?.[key] ?? {}, rest, value),
  };
};
