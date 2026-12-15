import { t } from '@config/i18n';
import { Component, css } from '@config/solidjs';
import octopusLogo from '~app/view/media/octopus-blue.svg';

export const DownloadAppHeader: Component<{ close: () => void }> = (props) => (
  <apphead
    class={css({
      position: 'relative',
      display: 'block',
      closearea: {
        display: 'block',
        position: 'absolute',
        top: 0,
        right: 0,
        button: {
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: '32px',
          height: '32px',
          border: 'none',
          borderRadius: '999px',
          backgroundColor: '#eef1f6',
          color: '#1f3c5c',
          fontSize: '18px',
          lineHeight: 1,
          cursor: 'pointer',
          '&:hover': { backgroundColor: '#e2e6ee' },
        },
      },
      appheader: {
        display: 'flex',
        gap: '12px',
      },
      appicon: {
        display: 'block',
        flexShrink: 0,
        width: '64px',
        height: '64px',
        padding: '2px',
        borderRadius: '12px',
        border: '2px solid #6f7bff',
        backgroundColor: '#fff',
        img: {
          display: 'block',
          width: '100%',
          height: '100%',
          objectFit: 'contain',
        },
      },
      appmeta: {
        display: 'flex',
        flexDirection: 'column',
        gap: '4px',
        minWidth: 0,
        p: {
          margin: 0,
          fontSize: '14px',
          color: '#4a5568',
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
        },
      },
      apptitlerow: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        h2: {
          margin: 0,
          fontSize: '18px',
          fontWeight: 'bold',
        },
      },
      freebadge: {
        display: 'inline-block',
        padding: '2px 8px',
        border: '1px solid #b7e4cc',
        borderRadius: '6px',
        backgroundColor: '#e8f7ef',
        color: '#1f7a55',
        fontSize: '12px',
      },
      agebadge: {
        display: 'inline-block',
        padding: '2px 8px',
        borderRadius: '6px',
        backgroundColor: '#eef1f6',
        color: '#4a5568',
        fontSize: '12px',
      },
      ratingrow: {
        display: 'flex',
        gap: '12px',
        fontSize: '13px',
        strong: { color: '#2bb409' },
        i: { color: '#f5b301', fontSize: '13px' },
        span: { color: '#6b7280' },
      },
      languagespan: {
        fontSize: '12px',
        display: 'inline-block',
        padding: '2px 8px',
        borderRadius: '6px',
        backgroundColor: '#eef1f6',
        color: '#4a5568',
        letterSpacing: '0.025em',
      },
    })}
  >
    <closearea>
      <button
        type='button'
        aria-label={t('app.download.close')}
        onClick={props.close}
      >
        ✕
      </button>
    </closearea>

    <appheader>
      <appicon>
        <img src={octopusLogo} />
      </appicon>
      <appmeta>
        <apptitlerow>
          <h2>{t('app.download.app_name')}</h2>
          <freebadge>{t('app.download.free')}</freebadge>
          <agebadge>4+</agebadge>
        </apptitlerow>
        <p>{t('app.download.tagline')}</p>
        <ratingrow>
          <strong>
            4.9 <i class='fas fa-star' aria-hidden='true' />
          </strong>
          <span>8k+ ratings</span>
          <languagespan>EN • FR • ES</languagespan>
        </ratingrow>
      </appmeta>
    </appheader>
  </apphead>
);
