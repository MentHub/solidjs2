import { language } from '@config/i18n';
import { intlTimeZone } from '@config/intl';
import { HydrationScript, ParentProps } from '@config/solidjs';

// The document shell (the index.html replacement), picked up by the
// src/Document.* convention; it must render the full <html> and ships no
// client JS. <HydrationScript /> is stripped from the prerendered shell in
// client mode and activates under `ssr: true`. Delete this file to fall
// back to the plugin's built-in shell.
export default function Document(props: ParentProps) {
  return (
    // SSR: the request's language and timezone; the browser hydrates with
    // the same ones (`renderedIntl` in @config/intl)
    <html lang={language()} data-tz={intlTimeZone()}>
      <head>
        <meta charset='utf-8' />
        {/* viewport-fit=cover: the Capacitor apps pad the safe areas */}
        <meta
          name='viewport'
          content='width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=0, viewport-fit=cover'
        />
        <meta name='msapplication-tap-highlight' content='no' />
        {/* pages replace the title and description (App.tsx, SeoHead) */}
        <title>Octopus</title>
        <meta name='apple-mobile-web-app-title' content='Octopus' />
        <meta name='application-name' content='Octopus' />
        <meta name='msapplication-TileColor' content='#fff' />
        <meta name='theme-color' content='#fff' />
        <link rel='icon' type='image/x-icon' href='/icon/favicon.ico' />
        <link
          rel='apple-touch-icon'
          sizes='180x180'
          href='/icon/apple-touch-icon.png'
        />
        {/* SSR builds serve both files (.config/webAppFiles.ts) */}
        {__SSR__ && (
          <>
            <link rel='manifest' href='/.web-app-manifest.json' />
            <link
              rel='web-app-origin-association'
              href='/.web-app-origin-association'
            />
          </>
        )}
        <link
          rel='stylesheet'
          href='https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.4/css/all.min.css'
        />
        {/* Fredoka One: the homepage's hand-drawn headings (`hand`) */}
        <link rel='preconnect' href='https://fonts.googleapis.com' />
        <link
          rel='preconnect'
          href='https://fonts.gstatic.com'
          crossorigin=''
        />
        <link
          rel='stylesheet'
          href='https://fonts.googleapis.com/css2?family=Fredoka+One&display=swap'
        />
        <HydrationScript />
      </head>
      <body>{props.children}</body>
    </html>
  );
}
