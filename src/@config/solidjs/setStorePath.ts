import type { SetStoreFunction } from './createStore';

/**
 * Write `value` (or `value(prev)`) at `path`, creating missing (or
 * null/undefined) objects or arrays on the way (unlike a path setter, which
 * needs the parents to exist).
 */
export function setStorePath<T>(
  set: SetStoreFunction<T>,
  path: (string | number)[],
  value: any | ((prev: any) => any)
) {
  set((state) => {
    let current = state as any;

    for (let i = 0; i < path.length - 1; i++) {
      const key = path[i];
      // missing or empty: Solid 2 keeps a key set to undefined (Solid 1
      // deleted it), e.g. `error: undefined` after a handleApi request
      if (current[key] == null) {
        current[key] = typeof path[i + 1] === 'number' ? [] : {};
      }
      current = current[key];
    }

    const lastKey = path[path.length - 1];
    current[lastKey] =
      typeof value === 'function' ? value(current[lastKey]) : value;
  });
}
