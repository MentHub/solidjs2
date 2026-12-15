import { t } from '@config/i18n';
import { Component, css } from '@config/solidjs';

const baseClass = css({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '6px',
  border: 'none',
  background: 'transparent',
  color: '#6b7280',
  fontWeight: '500',
  fontSize: '0.8rem',
  borderRadius: '999px',
  padding: '6px 12px',
  cursor: 'pointer',
  transition: 'background .15s, color .15s, box-shadow .15s',
});

const activeClass = css({
  background: '#fff',
  color: '#12233f',
  fontWeight: '600',
  boxShadow: '0 1px 2px rgba(16,24,40,0.12)',
});

export const ScheduleViewToggle: Component<{
  view: 'list' | 'calendar';
  onChange: (view: 'list' | 'calendar') => void;
}> = (props) => {
  const button = (target: 'list' | 'calendar', icon: string, label: string) => (
    <button
      type='button'
      onClick={() => props.onChange(target)}
      aria-pressed={(props.view === target) ? 'true' : 'false'}
      class={`${baseClass} ${props.view === target ? activeClass : ''} ${css({ flex: 1, justifyContent: 'center' })}`}
    >
      <i class={`fa ${icon}`} />
      {label}
    </button>
  );

  return (
    <div
      class={css({
        display: 'flex',
        width: '100%',
        alignItems: 'center',
        gap: '0',
        background: '#f3f4f6',
        borderRadius: '999px',
        padding: '3px',
      })}
    >
      {button('calendar', 'fa-calendar', t('activities.detail.view.calendar'))}
      {button('list', 'fa-list-ul', t('activities.detail.view.list'))}
    </div>
  );
};
