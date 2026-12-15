import { createViteConfig } from './vite.config.ts';

// Capacitor android app: CSR build into build-app/ (bunx cap sync android)
export default createViteConfig(false, 'android');
