import { createViteConfig } from './vite.config.ts';

// Capacitor ios app: CSR build into build-app/ (bunx cap sync ios)
export default createViteConfig(false, 'ios');
