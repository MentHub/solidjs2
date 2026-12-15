import { Component, css } from '@config/solidjs';
import { Card } from './Card';

export const Ad: Component<{
  image?: TUrl;
  type: string;
  content: string;
}> = (props) => (
  <Card
    tag='ad'
    class={css({
      padding: 0,
      margin: '0 0 16px',
      label: {
        padding: '4px 12px',
        display: 'block',
        fontSize: '12px',
        color: '#6A7282',
      },
      img: {
        maxWidth: '100%',
        display: 'block',
      },
      adbody: {
        padding: '12px',
        display: 'block',
        h: {
          display: 'block',
          fontSize: '14px',
          color: '#0A0A0A',
        },
        p: {
          fontSize: '13px',
          color: '#4A5565',
          margin: '6px 0',
        },
        a: {
          color: '#155DFC',
        },
      },
    })}
  >
    <label>{props.type}</label>
    {props.image && <img src={props.image} />}
    <adbody
      // ad copy from the app's own API (rendering is commented out in ContainerApp)
      // eslint-disable-next-line solid/no-innerhtml
      innerHTML={props.content}
    />
  </Card>
);
