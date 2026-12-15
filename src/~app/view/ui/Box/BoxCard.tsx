import { Card } from '@app/view/theme/Card';
import { Component, css } from '@config/solidjs';

export const BoxCard: Component = (props) => {
  return (
    <Card
      tag='section'
      class={css({
        fontSize: '14px',
        a: {
          color: '#4ae',
          fontWeight: 'bold',
          '.mh-icon-external-link': { marginLeft: '6px' },
        },
        label: {
          display: 'block',
          color: '#716894',
          fontWeight: 'bold',
          marginTop: '20px',
          marginBottom: '5px',
          val: {
            marginLeft: '5px',
            color: '#a59eb5',
          },
        },
        error: { color: '#c44' },
        input: {
          lineHeight: '26px',
          fontWeight: 'bold',
        },
        'input,textarea,select': {
          width: '100%',
          background: '#fff',
          border: '2px solid #ccc',
          outline: 'none',
          padding: '5px',
        },
      })}
    >
      {props.children}
    </Card>
  );
};
