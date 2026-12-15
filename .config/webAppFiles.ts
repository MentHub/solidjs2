import type { Plugin } from 'vite';

/**
 * `/.web-app-manifest.json` and `/.web-app-origin-association` (installable
 * web app, PWA link capturing), per environment: `prod` mode is
 * octopus.menthub.com, every other mode octopus.menthub.in. Web SSR only:
 * emitted into the client build, and served by the dev server.
 */
export const webAppFiles = (mode: string): Plugin => {
  const env =
    mode === 'prod'
      ? { appId: 'com.menthub.octopus', domain: 'octopus.menthub.com' }
      : { appId: 'com.menthub.octopus-test', domain: 'octopus.menthub.in' };
  const manifestUrl = `https://${env.domain}/.web-app-manifest.json`;

  const files: Record<string, unknown> = {
    '.web-app-manifest.json': {
      name: 'Octopus',
      short_name: 'Octopus',
      id: env.appId,
      description:
        'Octopus makes it easier for parents to discover activities, classes, programs, and camps for their children in one convenient place. Instead of searching across multiple websites and program listings, parents can explore opportunities based on their child’s interests, age, location, and schedule.',
      screenshots: [
        'https://play-lh.googleusercontent.com/4UNLoSzDzrcgEoR15-lmEBHx_FmalHRuGyrDdtnKUXmuJfzL-Vl7lNLJXmZEazc0jd9qfalRB1u7w4m60Mj5=w5120-h2880-rw',
        'https://play-lh.googleusercontent.com/nwRnuC4hTyKwEtWK29AuZ5rIB1vkO2u-RnLVOmyde35pDEXpRji2E0FPlwRNtTEKxDMK5P8fZyefAayF_omKLKQ=w5120-h2880-rw',
        'https://play-lh.googleusercontent.com/0pjlxeC5Zy5bSVPpqwfZE0OEi75FWK3iiig8hwcRPBB9rrv8uuuTtwhH2G0zaSUUAVYfiX1b4-zHQu_p_cDXGg=w5120-h2880-rw',
        'https://play-lh.googleusercontent.com/F3X-hlByeDu8aWORcZxhqzPcb19TR8Ra3jOiqYRGExMM0EhPNPGBJBt5QttalyyuzLwWH4AxBLCBJ4ZOpuxfXbU=w5120-h2880-rw',
      ].map((src) => ({
        src,
        sizes: '941x1672',
        type: 'image/png',
        form_factor: 'narrow',
      })),
      shortcuts: [
        {
          name: 'Saved activities',
          url: '/activities/saved',
          description: 'View saved activities',
        },
        {
          name: 'Explore activities',
          url: '/activities',
          description: 'Explore activities',
        },
      ],
      start_url: '/',
      background_color: '#fff',
      theme_color: '#9ba9fa',
      scope: '/',
      display: 'standalone',
      icons: [
        {
          src: `https://${env.domain}/icon/android-chrome-512x512.png`,
          sizes: '512x512',
        },
        {
          src: `https://${env.domain}/icon/android-chrome-192x192.png`,
          sizes: '192x192',
        },
      ],
      prefer_related_applications: true,
      related_applications: [{ platform: 'webapp', url: manifestUrl }],
      capture_links: 'existing-client-event',
      url_handlers: [{ origin: `https://${env.domain}` }],
      protocol_handlers: [{ protocol: 'web+octopus', url: '/%s' }],
      launch_handler: { client_mode: 'focus-existing' },
      categories: ['social', 'lifestyle', 'entertainment'],
      web_apps: [
        {
          manifest: manifestUrl,
          details: { paths: ['/*'], exclude_paths: [] },
        },
      ],
    },
    '.web-app-origin-association': {
      web_apps: [{ manifest: manifestUrl, details: { paths: ['/*'] } }],
    },
  };
  const source = (name: string) => JSON.stringify(files[name], null, 2);

  return {
    name: 'web-app-files',
    // the browser build only (build/client), not the server bundle
    applyToEnvironment: (environment) => environment.name === 'client',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const name = req.url?.split('?')[0].slice(1) ?? '';
        if (!(name in files)) return next();
        res.setHeader('Content-Type', 'application/json');
        res.end(source(name));
      });
    },
    generateBundle() {
      for (const fileName of Object.keys(files))
        this.emitFile({ type: 'asset', fileName, source: source(fileName) });
    },
  };
};
