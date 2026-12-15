import { Component, css, JSXElement, Match, Switch } from '@config/solidjs';
import { NotFoundErrorScreen } from '../errorScreens/NotFoundErrorScreen';
import { EmptyCard } from './EmptyCard';
import { ErrorCard } from './ErrorCard';
import { SkeletonBasic } from './SkeletonBasic';

export const Loading: Component<{
  parameter: TStoreResponse;
  skeleton?: JSXElement;
  notFoundScreen?: JSXElement;
  isEmpty?: boolean;
  hideError?: boolean;
  emptyLabel?: string;
}> = (props) => (
  <Switch>
    {/* Loading */}
    <Match when={!props.parameter?.isReady}>
      <LoadingBar />
      {(!props.parameter?.data || props.isEmpty) &&
        (props.skeleton ?? <SkeletonBasic />)}
    </Match>

    {/* Not found */}
    <Match when={props.parameter?.error?.notfound}>
      {props.notFoundScreen ?? <NotFoundErrorScreen />}
    </Match>

    {/* Generic error */}
    <Match when={props.parameter?.isResponseError}>
      {!props.hideError && <ErrorCard parameter={props.parameter} />}
    </Match>

    {/* Empty */}
    <Match when={props.isEmpty}>
      <EmptyCard label={props.emptyLabel} />
    </Match>
  </Switch>
);

export const LoadingBar: Component = () => {
  return (
    <div
      class={css({
        height: '2px',
        position: 'fixed',
        zIndex: 100,
        top: 'env(safe-area-inset-top, 0px)',
        left: '0',
        right: '0',
        overflow: 'hidden',
        backgroundColor: '#ddd',
        '&:before': {
          content: "''",
          position: 'absolute',
          left: '-50%',
          height: '2px',
          width: '40%',
          backgroundColor: '#4bc67d',
          WebkitAnimation: 'lineAnim 1s linear infinite',
          MozAnimation: 'lineAnim 1s linear infinite',
          animation: 'lineAnim 1s linear infinite',
          borderRadius: '20px',
        },
        '@keyframes lineAnim': {
          '0%': { left: '-40%' },
          '50%': { left: '20%', width: '80%' },
          '100%': { left: '100%', width: '100%' },
        },
      })}
    />
  );
};
