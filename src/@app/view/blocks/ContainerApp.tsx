import { Component, css, Loading } from '@config/solidjs';
import { screen } from '@config/style';
import { ContainerWidth } from './ContainerWidth';

export const ContainerApp: Component<{
  hideSidepanel?: boolean;
  notLoggedin?: boolean;
}> = (props) => {
  const px = {
    topBar: 50,
    topTabs: 40,
    bottomBar: 60,
    bigGap: 25,
    smallGap: 4,
  };
  const envTop = 'env(safe-area-inset-top, 0px)';
  const envBottom = 'env(safe-area-inset-bottom, 0px)';

  return (
    <ContainerWidth notLoggedin={props.notLoggedin}>
      <containerapp
        class={css({
          display: 'block',
          contents: { display: 'block' },
          // ads: {
          //   float: 'right',
          //   position: 'sticky',
          //   top: '75px',
          //   width: '280px',
          // },
          [screen.mobile]: {
            marginTop: `calc(${envTop} + ${px.topBar}px + ${px.smallGap}px)`,
            '&:has(topbar toptabs)': {
              marginTop: `calc(${envTop} + ${
                px.topBar + px.topTabs + px.smallGap
              }px)`,
            },
            marginBottom: `calc(${envBottom} + ${
              props.notLoggedin ? 0 : px.bottomBar + px.smallGap
            }px)`,
          },
          // [screen.maxTablet]: {
          //   ads: { display: 'none' },
          // },
          [screen.minTablet]: {
            marginTop: `calc(${envTop} + ${px.topBar + px.bigGap}px)`,
            marginBottom: `calc(${envBottom} + ${px.bigGap}px)`,
            contents: { marginLeft: props.hideSidepanel ? 0 : '275px' },
          },
          // [screen.desktop]: {
          //   contents: { marginRight: '305px' },
          // },
        })}
      >
        {/* <ads>
          <For each={appStore.ads.data?.ads}>
            {(ad) => (
              <Ad type={ad.type} image={ad.image} content={ad.content} />
            )}
          </For>
        </ads> */}
        <Loading>{props.children}</Loading>
      </containerapp>
    </ContainerWidth>
  );
};
