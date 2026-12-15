import { TAppLocale } from './locale';

declare global {
  const __ANDROID__: boolean;
  const __IOS__: boolean;
  const __CAPACITOR__: boolean;
  const __PROD__: boolean;
  const __TEST__: boolean;
  /** SSR build (vite.config.ssr.ts); false for CSR and the Capacitor apps */
  const __SSR__: boolean;

  type TStoreResponse<D extends { res: any; req?: any } = { res: any }> = {
    reFetch?: () => void;
    updatedAt?: Date;
    dataUpdatedAt?: Date;
    isReady?: boolean;
    isResponseError?: boolean;
    isRequestError?: boolean;
    request?: D['req'];
  } & TApiResponseObject<D['res']>;

  interface Window {
    assets: string;
    language: TAppLocale;
  }
}
