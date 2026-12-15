import { t } from '@config/i18n';
import { Component, css } from '@config/solidjs';
import { screen } from '@config/style';
import cityIconsPattern from '~nearme/view/media/city-icons-pattern.png';

export const CitiesHero: Component<{
  query: string;
  onQueryChange: (query: string) => void;
}> = (props) => {
  return (
    <citieshero
      class={css({
        position: 'relative',
        display: 'block',
        width: '100%',
        padding: 'clamp(80px, 8vw, 112px) 24px 56px',
        overflow: 'hidden',
        boxSizing: 'border-box',
        textAlign: 'center',
        backgroundImage: `url(${cityIconsPattern}), linear-gradient(180deg, #a0a9f6 0%, #e6e9ff 72%, #f5f5ff 100%)`,
        backgroundRepeat: 'repeat, no-repeat',
        backgroundSize: '384px auto, 100% 100%',
        backgroundPosition: 'center top, center',
        h2: {
          position: 'relative',
          zIndex: 1,
          margin: '40px 0 24px',
          fontSize: 'clamp(1.75rem, 3.2vw, 2.5rem)',
          fontWeight: 700,
          lineHeight: 1.2,
          color: '#123859',
          span: {
            display: 'block',
            overflowWrap: 'anywhere',
          },
        },
        [screen.mobile]: {
          h2: { fontSize: '1.75rem' },
        },
      })}
    >
      <h2 id='cities-title'>
        <span>{t('app.cities.title')}</span>
      </h2>
      <searchwrap
        class={css({
          position: 'relative',
          zIndex: 1,
          display: 'block',
          maxWidth: '640px',
          margin: '0 auto',
          label: {
            display: 'block',
            span: {
              position: 'absolute',
              width: '1px',
              height: '1px',
              overflow: 'hidden',
              clip: 'rect(0 0 0 0)',
            },
          },
          searchicon: {
            position: 'absolute',
            left: '16px',
            top: '50%',
            transform: 'translateY(-50%)',
            display: 'flex',
            color: '#475569',
            pointerEvents: 'none',
          },
          'input[type="search"]': {
            width: '100%',
            height: '52px',
            padding: '0 16px 0 48px',
            font: 'inherit',
            fontSize: '16px',
            color: '#1F1B4D',
            background: '#fff',
            border: '1px solid #c5cbfa',
            borderRadius: '12px',
            boxSizing: 'border-box',
            '&::placeholder': { color: '#6B6A8F' },
            '&:focus-visible': {
              outline: '3px solid #5555d4',
              outlineOffset: '2px',
            },
          },
        })}
      >
        <searchicon>
          <svg
            width='20'
            height='20'
            viewBox='0 0 24 24'
            fill='none'
            stroke='currentColor'
            stroke-width='1.8'
            stroke-linecap='round'
            aria-hidden='true'
          >
            <circle cx='11' cy='11' r='7' />
            <path d='M20 20l-3.5-3.5' />
          </svg>
        </searchicon>
        <label>
          <span>{t('app.cities.search.label')}</span>
          <input
            type='search'
            value={props.query}
            onInput={(e) => props.onQueryChange(e.currentTarget.value)}
            placeholder={t('app.cities.search.placeholder')}
            autocomplete='off'
          />
        </label>
      </searchwrap>
    </citieshero>
  );
};
