import { AppStore } from '@app/data/store/App.store';
import { LocationStore } from '@app/data/store/Location.store';

import { Link } from '@app/view/theme/Link';
import { t } from '@config/i18n';
import { languageName } from '@config/intl';
import { Component, css } from '@config/solidjs';
import { screen } from '@config/style';
import octopusBlueLogo from '~app/view/media/octopus-blue.svg';
import { headingSmallTypography } from '~app/view/typography/headingSmall';
import { textTypography } from '~app/view/typography/text';
import { FooterStoreBadges } from './FooterStoreBadges';
import { OurProductsCard } from './OurProducts.card';

export const AppFooterCard: Component = () => {
  return (
    <footer
      class={css({
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        background: '#112a40',
        color: '#fff',
        padding: '2rem 4rem',
        gap: '0.5rem',
        [screen.mobile]: { padding: '1rem' },
        [screen.tablet]: { padding: '1rem 2rem' },
        [screen.desktop]: { gap: '0rem' },
      })}
    >
      <div
        class={css({
          display: 'flex',
          flexDirection: 'column',
          gap: '1.5rem',
          [screen.minTablet]: {
            flexDirection: 'row',
            flexWrap: 'wrap',
            gap: '1.5rem',
          },
          [screen.desktop]: {
            flexDirection: 'row',
            flexWrap: 'nowrap',
            gap: '1.5rem',
          },
        })}
      >
        <HomeFooterLogo />
        <HomeFooterLanguage />
        <HomeFooterLinks />
      </div>

      <div
        class={css({
          display: 'flex',
          flexDirection: 'column',
          gap: '0.5rem',
          alignItems: 'center',
        })}
      >
        <HomeFooterSocialLinks />
        <OurProductsCard />
        <HomeFooterCopyright />
      </div>
    </footer>
  );
};

const HomeFooterLogo: Component = () => {
  const { navigate } = LocationStore;
  return (
    <top
      class={css({
        display: 'block',
        img: { width: '11.25rem' },
        cursor: 'pointer',
        textAlign: 'center',

        [screen.minTablet]: { textAlign: 'start' },
      })}
      onClick={() => navigate('/app')}
    >
      <img src={octopusBlueLogo} alt='Octopus Logo' />
      <FooterStoreBadges />
    </top>
  );
};

const HomeFooterLinks: Component = () => {
  return (
    <links
      class={css({
        flex: 1,
        display: 'grid',
        gap: '2rem',
        boxSizing: 'border-box',
        paddingTop: '1.6rem',
        gridTemplateColumns: 'repeat(2, 1fr)',
        [screen.minTablet]: {
          gridTemplateColumns: 'repeat(4, 1fr)',
        },
        block: {
          display: 'block',
          marginBottom: '1.5rem',
          breakInside: 'avoid-column',
        },
        h6: {
          ...headingSmallTypography,
          fontSize: '18px',
          lineHeight: 2,
          color: '#fff',
          margin: '0',
        },
        a: {
          ...textTypography,
          fontSize: '16px',
          lineHeight: 2,
          display: 'block',
          color: 'rgba(255,255,255,.6)',
          i: { width: '1.8rem' },
          whiteSpace: 'nowrap',
          '&:hover': {
            color: '#fff',
          },
        },
      })}
    >
      <block>
        <h6>{t('app.footer.company')}</h6>
        <Link href='/app'>
          <i class='fa fa-child' />
          Octopus
        </Link>
        <a target='_blank' href='https://menthub.com/app/mentoring'>
          <i class='fa fa-rocket' />
          {t('app.topbar.mentoring')}
        </a>
        <a target='_blank' href='https://menthub.com/app/networking-card'>
          <i class='fa fa-address-card' />
          {t('app.topbar.networking_card')}
        </a>
      </block>

      <block>
        <h6>{t('app.footer.resources')}</h6>
        <Link href='/near-me'>
          <i class='fa fa-map-marker-alt' />
          {t('app.footer.near_me')}
        </Link>
        <a target='_blank' href='https://menthub.com/app/news'>
          <i class='fa fa-newspaper' />
          {t('app.topbar.news')}
        </a>
        <a target='_blank' href='https://menthub.com/app/blog'>
          <i class='fa fa-rss' />
          {t('app.topbar.blog')}
        </a>
      </block>

      <block>
        <h6>{t('app.footer.legal')}</h6>
        <a target='_blank' href='https://menthub.com/app/terms'>
          <i class='fa fa-file-signature' />
          {t('app.topbar.terms')}
        </a>
        <a target='_blank' href='https://menthub.com/app/privacy'>
          <i class='fa fa-lock' />
          {t('app.topbar.privacy')}
        </a>
        <a target='_blank' href='https://verifyd.org/contact'>
          <i class='fa fa-comment' />
          {t('app.topbar.support')}
        </a>
      </block>
      <block
        class={css({
          display: 'flex !important',
          flexDirection: 'column',
          alignItems: 'flex-start',
          gap: '0.4rem',
          marginBottom: '0 !important',
          [screen.mobile]: {
            flexDirection: 'column',
            alignItems: 'flex-start',
            gap: '0.4rem',
            minWidth: '0',
          },
        })}
      >
        <h6
          class={css({
            lineHeight: '1.6 !important',
            whiteSpace: 'nowrap',
            margin: '0',
          })}
        >
          {t('app.footer.list_question')}
        </h6>
        <button
          onClick={() =>
            window.open(
              (import.meta.env.VITE_MENTHUB_URL as string) + '/org/activity',
              '_blank'
            )
          }
          class={css({
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.6rem',
            margin: '0.8rem 0',
            boxSizing: 'border-box',
            maxWidth: '100%',
            [screen.mobile]: {
              margin: '0',
              padding: '0.3rem 0.5rem',
              fontSize: '12px',
              whiteSpace: 'nowrap',
            },
            padding: '0.3rem 1.2rem',
            border: '1px solid #C0A975',
            borderRadius: '999px',
            background: 'transparent',
            color: '#fff',
            cursor: 'pointer',
            fontSize: '16px',
            fontWeight: 600,
            fontFamily: 'Poppins, sans-serif',
            whiteSpace: 'nowrap',
            '&:hover': {
              background: '#C0A975',
              color: '#112a40',
            },
          })}
        >
          {t('app.activity')}
          <i class='fa fa-chevron-right' aria-hidden='true' />
        </button>
      </block>
    </links>
  );
};

const HomeFooterSocialLinks: Component = () => {
  return (
    <social
      class={css({
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: '1rem',
        [screen.mobile]: {
          marginTop: '1.5rem',
        },
        a: {
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '.75rem',
        },
        i: {
          color: '#fff',
          fontSize: '1.8rem',
          transition: 'transform 0.3s ease, color 0.3s ease',
          '&:hover': {
            transform: 'scale(1.2)',
            color: '#C0A975',
          },
        },
        svg: {
          display: 'block',
          width: '1em',
          height: '1em',
          fontSize: '1.8rem',
          fill: '#fff',
          transition: 'transform 0.3s ease, fill 0.3s ease',
          '&:hover': {
            transform: 'scale(1.2)',
            fill: '#C0A975',
          },
        },
      })}
    >
      <a target='_blank' href='https://www.instagram.com/menthub/'>
        <i class='fab fa-instagram' />
      </a>
      <a target='_blank' href='https://x.com/menthubapp'>
        <svg viewBox='0 0 512 512' aria-hidden='true'>
          <path d='M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z' />
        </svg>
      </a>
      <a target='_blank' href='https://www.facebook.com/MentHubApp'>
        <i class='fab fa-facebook-square' />
      </a>
      <a target='_blank' href='https://linkedin.com/company/menthub-app'>
        <i class='fab fa-linkedin' />
      </a>
    </social>
  );
};

const HomeFooterCopyright: Component = () => {
  const { appStore, setAppStore } = AppStore;

  return (
    <div
      class={css({
        ...textTypography,
        fontSize: '16px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '0.4rem',
        marginTop: '1rem',
        color: 'rgba(255,255,255,.8)',

        [screen.minTablet]: {
          flexDirection: 'row',
          justifyContent: 'center',
          '> e': {
            display: 'none',
          },
        },
      })}
    >
      <span
        class={css({
          display: 'inline',
          '> span': {
            display: 'none',
            [screen.desktop]: { display: 'inline' },
          },
        })}
      >
        &copy; {appStore.state.i18n.currentYear} Menthub (Verifyd Inc).{' '}
        <span>{t('app.footer.all_rights_reserved')}</span>
      </span>

      <e
        class={css({
          display: 'flex',
          alignItems: 'center',
          gap: '0.4rem',
          cursor: 'pointer',
        })}
        onClick={() => setAppStore('state', 'i18n', 'languageInit', false)}
      >
        <i class='fa fa-globe' />
        {languageName(
          appStore.state.i18n.language,
          appStore.state.i18n.language
        )}
        <i class='fa fa-chevron-down' />
      </e>
    </div>
  );
};

const HomeFooterLanguage: Component = () => {
  const { appStore, setAppStore } = AppStore;

  return (
    <bottom
      class={css({
        ...textTypography,
        display: 'none',
        whiteSpace: 'nowrap',
        color: 'rgba(255,255,255,.8)',
        padding: '0rem 0rem',
        e: {
          float: 'left',
          'i.fa-chevron-down': { marginLeft: '1rem' },
          'i.fa-globe': { marginRight: '1rem' },
        },

        [screen.minTablet]: {
          padding: '2.6rem 2.6rem',
          display: 'block',
          e: { float: 'right' },
        },
      })}
    >
      <e onClick={() => setAppStore('state', 'i18n', 'languageInit', false)}>
        <i class='fa fa-globe' />
        {languageName(
          appStore.state.i18n.language,
          appStore.state.i18n.language
        )}
        <i class='fa fa-chevron-down' />
      </e>
    </bottom>
  );
};
