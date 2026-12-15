import { AppStore } from '@app/data/store/App.store';
import { isBrowserLive, onBrowser } from '@config/solidjs/browser';
import { isServer } from '@solidjs/web';
import type { AxiosError, AxiosResponse } from 'axios';
import Swal from 'sweetalert2';
import { socket } from './websocket';

/**
 * @example
 * ```ts
 * setResponse: (responseBody) => {
 *   setXyzStore('keyPath', responseBody)
 *   // on <start> <finish>: updates [isReady] [isResponseError] [error] [message]
 *   // on <success>: updates [data] [dataUpdatedAt]
 *   // never updates: [request]
 *   if (responseBody.isReady) {
 *     // is true on <finish>
 *   }
 *   if (responseBody.data) {
 *     // data is available on <success>
 *     // handle new data separately from setXyzStore
 *   }
 *   if (responseBody.isResponseError) {
 *     // is true on <fail>
 *   }
 * }
 * ```
 *
 * Also returns a Promise of the final response body (never rejects; failures
 * resolve with `isResponseError`). Inside an async compute (SSR), omit
 * `setResponse` and use the Promise: store writes are not allowed there.
 * A one-way ws message resolves immediately with `{ isReady: true }`.
 */
export const handleApi = <D>({
  route,
  setResponse,
  hideErrorAlert,
}: {
  route: RouteDef<{ res: D; req: any }>;
  setResponse?: (
    responseBody: TStoreResponse<{ res: D; req: undefined }>
  ) => void;
  hideErrorAlert?: boolean;
}): Promise<TStoreResponse<{ res: D; req: undefined }>> => {
  if (setResponse) {
    // A call that writes a store is a browser call: the server can't keep
    // the result (store writes are skipped there), and during hydration the
    // store must still hold what the server rendered. SSR data goes through
    // `createHandleApiResource` instead.
    if (isServer) return Promise.resolve({});
    if (!isBrowserLive())
      return new Promise((resolve) =>
        onBrowser(() =>
          resolve(handleApi({ route, setResponse, hideErrorAlert }))
        )
      );
  }
  const ws = socket._on ? route.ws : undefined;
  // ws messages without _id are one-way: no response will arrive
  const isOneWay = !!ws && !ws._id;

  if (!isOneWay)
    setResponse?.({
      isReady: false,
      isResponseError: false,
      message: '',
      updatedAt: new Date(),
      error: undefined,
      reFetch: () => handleApi({ route, setResponse, hideErrorAlert }),
    });

  let resolve!: (
    responseBody: TStoreResponse<{ res: D; req: undefined }>
  ) => void;
  const response = new Promise<TStoreResponse<{ res: D; req: undefined }>>(
    (r) => (resolve = r)
  );

  const handleResponse = (
    responseBody: TStoreResponse<{ res: D; req: undefined }>
  ) => {
    processResponse(responseBody, !!hideErrorAlert);
    setResponse?.(responseBody);
    resolve(responseBody);
  };

  const handleWsMessage = (data: any) => {
    handleResponse(
      data.success
        ? {
            data: data.data,
            isReady: true,
            dataUpdatedAt: new Date(),
            updatedAt: new Date(),
            message: data.message,
          }
        : {
            isResponseError: true,
            isReady: true,
            updatedAt: new Date(),
            message: data.message,
            error: data.error,
          }
    );
  };

  if (ws) {
    socket.send(
      {
        _id: ws._id,
        method: ws.method,
        route: ws.route,
        request: ws.request,
      },
      Date.now() + 10_000,
      handleWsMessage
    );
    if (isOneWay) resolve({ isReady: true });
  } else if (!route.api) {
    // ws-only route while the socket is off (always the case on the server):
    // settle instead of leaving SSR waiting forever
    handleResponse({
      isResponseError: true,
      isReady: true,
      updatedAt: new Date(),
      message: 'Connection error',
    });
  } else {
    route
      .api()
      .then(
        (axiosResponse: AxiosResponse<TApiResponse<D>>) =>
          ({
            data: axiosResponse.data.data,
            isReady: true,
            dataUpdatedAt: new Date(),
            updatedAt: new Date(),
            message: axiosResponse.data.message,
          }) as TStoreResponse<{ res: D; req: undefined }>,
        (axiosError: AxiosError<TApiResponse<D>>) =>
          ({
            isResponseError: true,
            isReady: true,
            updatedAt: new Date(),
            message: axiosError.response?.data.message,
            error: axiosError.response?.data.error,
          }) as TStoreResponse<{ res: D; req: undefined }>
      )
      .then(handleResponse);
  }

  return response;
};

const processResponse = <
  T extends TStoreResponse<{ res: any; req: undefined }>,
>(
  responseBody: T,
  hideErrorAlert: boolean
) => {
  // SSR: no alerts. The server's responses are adopted at hydration without
  // re-running this, so a server-side failure never pops up in the browser.
  if (isServer) return;
  const { appStore, setAppStore } = AppStore;
  if (responseBody.isResponseError) {
    // session expired (or signed out elsewhere): the app shows logged out
    if (responseBody.error?.requirelogin && appStore.state.loggedIn === true) {
      setAppStore((s) => {
        s.state.loggedIn = false;
        s.state.user = undefined;
      });
    }
    if (responseBody.message || !responseBody.error) {
      if (!hideErrorAlert)
        void Swal.fire({
          icon: 'error',
          text: responseBody.message || 'Connection error',
        });
    }
  } else {
    if (responseBody.message) {
      void Swal.fire({
        icon: 'success',
        text: responseBody.message,
        timer: 2000,
      });
    }
  }
};

export type RouteDef<T extends { req: any; res: any }> = {
  api?: () => Promise<AxiosResponse<TApiResponse<T['res']>>>;
  ws?: {
    _id?: string;
    method: 'get' | 'post' | 'put' | 'patch' | 'delete';
    route: string;
    request?: T['req'];
  };
};

export const routeDef = <T extends { req: any; res: any }>(r: RouteDef<T>) => r;
