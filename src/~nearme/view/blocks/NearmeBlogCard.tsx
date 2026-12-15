import { Component, Show, css } from '@config/solidjs';
import type { NearmeQrArticle } from '~nearme/data/type/nearmeQr.type';

export type NearmeBlogCardArticle = NearmeQrArticle & { topic: string };

type NearmeBlogCardProps = {
  article: NearmeBlogCardArticle;
  href: string;
};

export const NearmeBlogCard: Component<NearmeBlogCardProps> = (props) => {
  const summary = () => props.article.m.brief ?? '';

  return (
    <blogcard
      class={css({
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        backgroundColor: '#ffffff',
        overflow: 'hidden',
        border: 'none',
        boxShadow: 'none',
        a: {
          display: 'flex',
          flexDirection: 'column',
          flex: '1',
          textDecoration: 'none',
          color: 'inherit',
          cursor: 'pointer',
        },
        blogmedia: {
          position: 'relative',
          display: 'block',
          width: '100%',
          aspectRatio: '16 / 9',
          overflow: 'hidden',
          backgroundColor: '#f0f0f0',
          img: {
            position: 'absolute',
            inset: 0,
            display: 'block',
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          },
        },
        blogplaceholder: {
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          i: {
            fontSize: '28px',
            color: '#94a3b8',
          },
        },
        blogbody: {
          display: 'flex',
          flexDirection: 'column',
          flex: '1',
          padding: '14px 16px 16px',
        },
        blogtopic: {
          display: 'block',
          fontSize: '11px',
          fontWeight: 600,
          letterSpacing: '0.5px',
          textTransform: 'uppercase',
          color: '#0891b2',
          marginBottom: '8px',
        },
        blogtitle: {
          display: 'block',
          fontSize: '20px',
          fontWeight: 600,
          color: '#0f172a',
          lineHeight: '1.2',
          margin: '0 0 8px',
          transition: 'color 250ms ease',
        },
        blogsummary: {
          display: '-webkit-box',
          overflow: 'hidden',
          margin: '0',
          color: '#64748b',
          fontSize: '14px',
          lineHeight: '1.45',
          '-webkit-line-clamp': '3',
          '-webkit-box-orient': 'vertical',
        },
        '&:hover': {
          blogtitle: { color: '#0891b2' },
        },
      })}
    >
      <a href={props.href}>
        <blogmedia>
          <Show
            when={props.article.m?.cover_pic}
            fallback={
              <blogplaceholder>
                <i class='fa fa-image' aria-hidden='true' />
              </blogplaceholder>
            }
          >
            {(src) => <img src={src()} alt='' loading='lazy' />}
          </Show>
        </blogmedia>
        <blogbody>
          <blogtopic>{props.article.topic}</blogtopic>
          <blogtitle>{props.article.q}</blogtitle>
          <Show when={summary()}>
            <blogsummary>{summary()}</blogsummary>
          </Show>
        </blogbody>
      </a>
    </blogcard>
  );
};
