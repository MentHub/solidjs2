import { t } from '@config/i18n';
import { Component, Show, css } from '@config/solidjs';

export const MonthYearPicker: Component<{
  label: string;
  value?: string;
  onInput: (value: string) => void;
}> = (props) => {
  const ageMonths = () => {
    const dob = props.value;
    if (!dob || typeof dob !== 'string') return undefined;
    const m = dob.match(/^(\d{4})-(\d{2})/);
    if (!m) return undefined;
    const y = Number(m[1]);
    const mo = Number(m[2]);
    if (!y || !mo || mo < 1 || mo > 12) return undefined;
    const now = new Date();
    const diff = (now.getFullYear() - y) * 12 + (now.getMonth() + 1 - mo);
    if (diff < 0) return undefined;
    return Math.max(diff, 1);
  };

  const ageText = () => {
    const months = ageMonths();
    if (months === undefined) return undefined;
    return months <= 36 ? `${months} mo` : `${Math.floor(months / 12)}y`;
  };

  return (
    <div
      class={css({
        display: 'flex',
        alignItems: 'flex-end',
        width: '100%',
        gap: '10px',
      })}
    >
      <div
        class={css({
          display: 'flex',
          flexDirection: 'column',
          flex: '1',
          minWidth: 0,
        })}
      >
        <label
          class={css({
            fontSize: '11px',
            fontWeight: 700,
            letterSpacing: '0.02em',
            color: '#8a92a3',
            marginBottom: '6px',
            paddingLeft: '2px',
          })}
        >
          {props.label}
        </label>
        <div
          class={css({
            position: 'relative',
            width: '100%',
            border: '1px solid #e3e7ee',
            borderRadius: '999px',
            overflow: 'hidden',
            '&:focus-within': { borderColor: '#14213d' },
          })}
        >
          <input
            type='month'
            value={props.value}
            onInput={(e) => props.onInput(e.currentTarget.value)}
            onChange={(e) => props.onInput(e.currentTarget.value)}
            class={css({
              width: '100%',
              height: '36px',
              boxSizing: 'border-box',
              border: 0,
              borderRadius: '999px',
              outline: 'none',
              padding: '0 36px 0 14px',
              fontSize: '13px',
              color: '#14213d',
              backgroundColor: 'white',
              '&::-webkit-calendar-picker-indicator': {
                opacity: 0,
                position: 'absolute',
                right: 0,
                width: '36px',
                height: '100%',
                cursor: 'pointer',
              },
            })}
          />
          <i
            class='fa fa-calendar-alt'
            aria-hidden='true'
            style={{
              position: 'absolute',
              right: '12px',
              top: '50%',
              transform: 'translateY(-50%)',
              color: '#8a92a3',
              'font-size': '12px',
              'pointer-events': 'none',
            }}
          />
        </div>
      </div>

      <Show when={ageText() !== undefined}>
        <div
          class={css({
            display: 'flex',
            flexDirection: 'column',
            flex: 'none',
          })}
        >
          <label
            class={css({
              fontSize: '11px',
              fontWeight: 700,
              letterSpacing: '0.02em',
              color: '#8a92a3',
              marginBottom: '6px',
              paddingLeft: '8px',
            })}
          >
            {t('app.events.filters.age')}
          </label>
          <tag
            class={css({
              display: 'inline-flex',
              alignItems: 'center',
              height: '36px',
              boxSizing: 'border-box',
              background: '#eef2f8',
              color: '#5b6578',
              borderRadius: '999px',
              padding: '0 12px',
              fontSize: '12px',
              fontWeight: 700,
              whiteSpace: 'nowrap',
            })}
          >
            {ageText()}
          </tag>
        </div>
      </Show>
    </div>
  );
};

export default MonthYearPicker;
