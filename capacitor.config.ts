import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.menthub.octopus',
  appName: 'Octopus',
  webDir: 'build-app',

  ios: {
    backgroundColor: '#fff',
  },

  plugins: {
    CapacitorCookies: {
      enabled: true,
    },
    CapacitorHttp: {
      enabled: true,
    },
  },
};

export default config;
