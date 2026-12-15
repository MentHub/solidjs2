import { postMessageHandler } from './messageHandler/postMessageHandler';

export const inAppUrlOpen = async (url: string) => {
  if (__CAPACITOR__) {
    const { InAppBrowser } = await import('@capgo/inappbrowser');

    const INJECT_CODE = `
      (function() {
        if (window.__openerInjected) return;
        window.__openerInjected = true;

        window.opener = {
          postMessage: function(message, targetOrigin) {
            try {
              var payload = typeof message === 'string' ? JSON.parse(message) : message;

              window.mobileApp.postMessage( { "origin" : window.location.origin,"data" : payload, "type" : "message"} );
            } catch(e) {
              alert(e.message);
            }
          }
        };

        console.log('[Inject] opener ready');
      })();
    `;

    try {
      await InAppBrowser.removeAllListeners();

      let injected = false;

      await Promise.all([
        InAppBrowser.addListener('urlChangeEvent', () => {
          injected = false;
        }),

        InAppBrowser.addListener('messageFromWebview', (event) => {
          postMessageHandler(event as MessageEvent<any>);
        }),

        InAppBrowser.addListener('closeEvent', async () => {
          injected = false;
          await InAppBrowser.removeAllListeners();
        }),

        InAppBrowser.addListener('pageLoadError', async () => {
          injected = false;
          await InAppBrowser.close();
          await InAppBrowser.removeAllListeners();
        }),

        InAppBrowser.addListener('browserPageLoaded', async () => {
          if (injected) return;
          injected = true;
          try {
            await InAppBrowser.executeScript({ code: INJECT_CODE });
          } catch (e) {
            injected = false;
          }
        }),
      ]);

      await InAppBrowser.openWebView({ url });
    } catch (e) {
      await InAppBrowser.removeAllListeners();
      throw e;
    }
  } else {
    window.open(
      url,
      '_blank',
      `toolbar=no,location=no,status=no,menubar=no,scrollbars=1,resizable=no,width=480,height=480`
    );
  }
};
