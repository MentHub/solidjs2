import { openMap } from '@app/utils/openMap';
import { t } from '@config/i18n';
import { localDayDateAbbrevYearString, localTimeString } from '@config/intl';
import { Component, For, Show, css } from '@config/solidjs';
import { screen } from '@config/style';
import { TActivityActivityGetActivity } from '@schema/activity';
import { ActivityDetailRegistration } from './ActivityDetailRegistration';

export const ActivityDetailMeta: Component<{
  activity: TActivityActivityGetActivity['res']['activity'];
  timezone: TTimezoneISO | undefined;
}> = (props) => {
  const programDate = () => {
    if (!props.timezone) return '';
    const dates = props.activity.dates || [];
    const start = props.activity.first_start_at || dates[0]?.start;
    const end = props.activity.last_end_at || dates[dates.length - 1]?.end;
    if (!start || !end) return '';
    const s = localDayDateAbbrevYearString(start, props.timezone);
    const e = localDayDateAbbrevYearString(end, props.timezone);
    return s === e ? s : `${s} - ${e}`;
  };

  const timingText = () => {
    const d = props.activity.details || {};
    const day = d['day'];
    const time = d['time'];
    if (day && time) return `${day}, ${time}`;
    if (time) return time;
    if (day) return day;
    if (!props.timezone) return '';
    const dates = props.activity.dates || [];
    const start = props.activity.first_start_at || dates[0]?.start;
    const end = props.activity.last_end_at || dates[dates.length - 1]?.end;
    if (!start || !end) return '';
    const s = localTimeString(start, props.timezone);
    const e = localTimeString(end, props.timezone);
    return `${s} → ${e}`;
  };

  const venueText = () => {
    const loc = props.activity.location || {};
    const parts = [loc.venue, props.activity.details?.['room']].filter(Boolean);
    return parts.join(', ');
  };

  const addressText = () => {
    const loc = props.activity.location || {};
    const parts = [
      loc.address,
      loc.city,
      loc.region_code,
      loc.postal_code,
      loc.country_code,
    ].filter(Boolean);
    return parts.join(', ');
  };

  const ageText = () => {
    const d = props.activity.details?.['age'];
    if (d) {
      const str = String(d).trim();
      if (!str) return '';
      return str;
    }
    const f = props.activity.filters || {};
    const min = f.min_age;
    const max = f.max_age;
    if (!min && !max) return '';
    const fmt = (v: string) => {
      const n = Number(v);
      if (!n) return v;
      const total = Math.round(n);
      if (total >= 12 && total % 12 === 0) {
        const yrs = String(total / 12);
        const tv = t('activities.detail.meta.yrs', { n: yrs });
        if (!tv || tv.startsWith('{') || tv.trim() === '') return `${yrs} yrs`;
        return tv;
      }
      if (total > 12) {
        const y = String(Math.floor(total / 12));
        const m = String(total % 12);
        const tv = t('activities.detail.meta.y_m', { y, m });
        if (!tv || tv.startsWith('{') || tv.trim() === '') return `${y}y ${m}m`;
        return tv;
      }
      const tv = t('activities.detail.meta.mo', { n: String(total) });
      if (!tv || tv.startsWith('{') || tv.trim() === '') return `${total} mo`;
      return tv;
    };
    if (min && max) return `${fmt(min)} - ${fmt(max)}`;
    const single = min || max;
    return single ? fmt(single) : '';
  };

  const handleOpenMap = () => {
    const l = props.activity.location;
    openMap({
      lat: l.lat,
      lon: l.lon,
      address: `${l.address}, ${l.city}, ${l.region_code} ${l.postal_code}, ${l.country_code}`,
    });
  };

  const rows = () => {
    const r: {
      icon: string;
      value: string;
      sub?: string;
      onClick?: () => void;
    }[] = [];

    if (programDate())
      r.push({ icon: 'fa-calendar-alt', value: programDate() });
    if (timingText()) r.push({ icon: 'fa-clock', value: timingText() });
    if (ageText()) r.push({ icon: 'fa-child', value: ageText() });
    if (venueText() && addressText())
      r.push({
        icon: 'fa-map-marker',
        value: venueText(),
        sub: addressText(),
        onClick: handleOpenMap,
      });
    else if (venueText()) r.push({ icon: 'fa-building', value: venueText() });
    else if (addressText())
      r.push({
        icon: 'fa-map-marker',
        value: addressText(),
        onClick: handleOpenMap,
      });

    return r;
  };

  return (
    <metawrap class={css({ display: 'block' })}>
      <Show when={rows().length > 0}>
        <metagrid
          class={css({
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: '16px 24px',
            [screen.minTablet]: {
              gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
            },
          })}
        >
          <For each={rows()}>
            {(r) => (
              <metarow
                class={css({
                  display: 'flex',
                  gap: '12px',
                  alignItems: 'flex-start',
                })}
              >
                <span
                  class={css({
                    width: '20px',
                    flex: 'none',
                    color: '#12233f',
                    paddingTop: '1px',
                    fontSize: '15px',
                    textAlign: 'center',
                  })}
                >
                  <i class={`fa ${r.icon}`} />
                </span>
                <metaval class={css({ display: 'block' })}>
                  <Show
                    when={r.onClick && !r.sub}
                    fallback={
                      <b
                        class={css({
                          display: 'block',
                          fontWeight: '600',
                          color: '#12233f',
                          fontSize: '0.9rem',
                          lineHeight: '1.45',
                        })}
                      >
                        {r.value}
                      </b>
                    }
                  >
                    <button
                      type='button'
                      class={css({
                        display: 'block',
                        color: '#12233f',
                        fontSize: '0.85rem',
                        textDecoration: 'underline',
                        textUnderlineOffset: '3px',
                        background: 'transparent',
                        border: '0',
                        padding: '0',
                        fontFamily: 'inherit',
                        textAlign: 'left',
                        cursor: 'pointer',
                        '&:focus-visible': {
                          outline: '3px solid #2d5fb4',
                          outlineOffset: '2px',
                        },
                      })}
                      onClick={r.onClick}
                      title={r.value}
                    >
                      {r.value}
                    </button>
                  </Show>
                  <Show when={r.sub}>
                    <button
                      type='button'
                      class={css({
                        display: 'block',
                        color: '#12233f',
                        fontSize: '0.85rem',
                        textDecoration: 'underline',
                        textUnderlineOffset: '3px',
                        background: 'transparent',
                        border: '0',
                        padding: '0',
                        fontFamily: 'inherit',
                        textAlign: 'left',
                        cursor: 'pointer',
                        '&:focus-visible': {
                          outline: '3px solid #2d5fb4',
                          outlineOffset: '2px',
                        },
                      })}
                      onClick={r.onClick}
                      title={r.sub}
                    >
                      {r.sub}
                    </button>
                  </Show>
                </metaval>
              </metarow>
            )}
          </For>
        </metagrid>
      </Show>
      <ActivityDetailRegistration
        activity={props.activity}
        hasMetaRows={rows().length > 0}
      />
    </metawrap>
  );
};
