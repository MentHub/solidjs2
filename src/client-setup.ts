// Runs in the browser before the app renders or hydrates (start.clientSetup
// in .config/vite.config.ts); the server never runs it.
import { preferences } from '@app/utils/preferences';

// Capacitor's storage is async: saved state (login, language, filters) must
// be in memory before the stores read it once live. The web reads
// localStorage on demand, so the web build skips this (compiled out).
if (__CAPACITOR__) await preferences.init();
