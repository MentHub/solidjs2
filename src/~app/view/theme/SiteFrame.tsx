import { LocationStore } from '@app/data/store/Location.store';
import { SkeletonBasic } from '@app/view/theme/SkeletonBasic';
import { Component, css, Loading, useLocation } from '@config/solidjs';
import { AppFooterCard } from '../blocks/global/AppFooter.card';
import { AppNavbar } from '../blocks/global/AppNavbar';

export const SiteFrame: Component = (props) => {
  const { locationStore } = LocationStore;
  const location = useLocation();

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

      {/* the page's own boundary, keyed by path: while a page (its code or
          data) loads, the navbar and footer show with a skeleton, instead of
          the previous screen held blank (SILENT_HOLD, e.g. `/` → `/app`) */}
      <div class={css({ minHeight: '60vh' })}>
        <Loading on={location.pathname} fallback={<SkeletonBasic />}>
          {props.children}
        </Loading>
      </div>

      {!isInvitePage() && <AppFooterCard />}
    </site>
  );
};
