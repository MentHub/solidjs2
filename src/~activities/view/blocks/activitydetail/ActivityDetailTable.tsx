import { Component, css } from '@config/solidjs';

export const DetailTable: Component<{
  icon: string;
  title: string;
  badge?: string;
  children?: any;
}> = (props) => (
  <div
    class={css({
      marginBottom: '16px',
      border: '1px solid #e2e8f0',
      borderRadius: '18px',
      overflow: 'hidden',
      background: '#fff',
      boxShadow:
        '0 1px 2px rgba(15,23,42,0.05), 0 8px 24px rgba(15,23,42,0.06)',
    })}
  >
    <div
      class={css({
        padding: '12px 16px',
        background: 'linear-gradient(135deg,#0f172a 0%,#1e3a5f 100%)',
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
      })}
    >
      <span
        class={css({
          width: '30px',
          height: '30px',
          borderRadius: '10px',
          background: 'rgba(255,255,255,0.14)',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#fff',
          fontSize: '13px',
          flex: '0 0 auto',
        })}
      >
        <i class={`fa ${props.icon}`} />
      </span>
      <span
        class={css({
          color: '#fff',
          fontSize: '12px',
          fontWeight: 800,
          textTransform: 'uppercase',
          letterSpacing: '0.08em',
        })}
      >
        {props.title}
      </span>
      {props.badge && (
        <span
          class={css({
            marginLeft: 'auto',
            fontSize: '11px',
            fontWeight: 800,
            color: '#0f172a',
            background: '#fff',
            padding: '4px 12px',
            borderRadius: '999px',
            whiteSpace: 'nowrap',
          })}
        >
          {props.badge}
        </span>
      )}
    </div>
    <div
      class={css({
        overflowX: 'auto',
      })}
    >
      <table
        class={css({
          width: '100%',
          borderCollapse: 'collapse',
        })}
      >
        {props.children}
      </table>
    </div>
  </div>
);

export default DetailTable;