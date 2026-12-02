import '@solidjs/web';

declare module '@solidjs/web' {
  namespace JSX {
    interface IntrinsicElements {
      [tagName: string]: JSX.HTMLAttributes<HTMLElement>;
    }
  }
}
