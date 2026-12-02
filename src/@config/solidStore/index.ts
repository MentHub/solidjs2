export { createStore, reconcile, snapshot } from 'solid-js';

/**
 * Inside a store draft, shallow-merge `value` into `target[key]` (created if
 * missing). Fields `value` does not carry are kept — the 1.x path-setter
 * merge, e.g. old `data` stays visible while a refresh is in flight.
 *
 * @example
 * setSampleStore((s) => mergeSlot(s.activity, activityId, response));
 */
export const mergeSlot = <T extends object, K extends keyof T>(
  target: T,
  key: K,
  value: Partial<NonNullable<T[K]>>
) => {
  const slot = target[key];
  if (slot) Object.assign(slot, value);
  else target[key] = { ...value } as T[K];
};
