import { isServer } from '@config/solidjs';

/**
 * Persisted key/value preferences (localStorage on the web). Browser only:
 * on the server every read is empty and writes are ignored, so nothing
 * per-user reaches a server render.
 */
export const preferences = {
  state: {} as Record<string, string>,
  get: (key: string) =>
    isServer
      ? null
      : (preferences.state[key] ??
        (__CAPACITOR__ ? null : localStorage.getItem(key))),
  getJson: <T>(key: string) => {
    const value = preferences.get(key);
    if (value) return JSON.parse(value) as T;
  },
  set: (key: string, value: string) => {
    if (isServer) return;
    preferences.state[key] = value;
    localStorage.setItem(key, value);
  },
  setJson: (key: string, value: any) =>
    preferences.set(key, JSON.stringify(value)),
  delete: (key: string) => {
    if (isServer) return;
    delete preferences.state[key];
    localStorage.removeItem(key);
  },
  /**
   * Capacitor, before the app renders (src/client-setup.ts). Web: not called
   * (localStorage is synchronous and read on demand). Capacitor:
   * @capacitor/preferences is async, so its values are loaded here once.
   */
  init: async () => {
    if (isServer) return true;
    if (__CAPACITOR__) {
      const { Preferences } = await import('@capacitor/preferences');

      preferences.set = (key: string, value: string) => {
        preferences.state[key] = value;
        Preferences.set({ key, value });
      };
      preferences.delete = (key: string) => {
        delete preferences.state[key];
        Preferences.remove({ key });
      };

      const { keys } = await Preferences.keys();
      const values = await Promise.all(
        keys.map((key) => Preferences.get({ key }))
      );
      keys.forEach((key, i) => {
        if (values[i].value) preferences.state[key] = values[i].value;
      });
    } else {
      Object.assign(preferences.state, localStorage);
    }
    return true;
  },
};
