import { LocationStore } from '@app/data/store/Location.store';
import { Component, css } from '@config/solidjs';
import { AppFooterCard } from '../blocks/global/AppFooter.card';
import { AppNavbar } from '../blocks/global/AppNavbar';

export const SiteFrame: Component = (props) => {
  const { locationStore } = LocationStore;

  const isInvitePage = () => locationStore.path[1] === 'invite';

  const envTop = 'env(safe-area-inset-top, 0px)';
  const envBottom = 'env(safe-area-inset-bottom, 0px)';

  return (
    <site
      class={css({
        display: 'block',
        backgroundColor: 'white',
        paddingTop: '4rem',
        marginTop: `${envTop}`,
        marginBottom: `${envBottom}`,
      })}
    >
      <AppNavbar />

      <div class={css({ minHeight: '60vh' })}>{props.children}</div>

      {!isInvitePage() && <AppFooterCard />}
    </site>
  );
};
