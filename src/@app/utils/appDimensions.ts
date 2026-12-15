import { isServer } from '@config/solidjs';

export type AppDimensions = {
  width: number;
  height: number;
  aspectRatio: number;
};

/** SSR (and the hydrating browser) use this; the real size is set once live. */
export const DEFAULT_DIMENSIONS: AppDimensions = {
  width: 1280,
  height: 800,
  aspectRatio: 1280 / 800,
};

export const appDimensions = (): AppDimensions =>
  isServer
    ? DEFAULT_DIMENSIONS
    : {
        width: window.innerWidth,
        height: window.innerHeight,
        aspectRatio: window.innerWidth / window.innerHeight,
      };
