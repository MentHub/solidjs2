import { t } from '@config/i18n';
import { Component, css, For } from '@config/solidjs';
import { screen } from '@config/style';

import logify from '../../media/images/brands/logify.png';
import verifyD from '../../media/images/brands/verifyD.png';

type Product = {
  name: () => string;
  description: () => string;
  logo: string;
  href?: string;
};

const products: Product[] = [
  {
    name: () => t('app.our_products.menthub.name'),
    description: () => t('app.our_products.menthub.description'),
    logo: ' https://brand.menthub.com/logo-m/m-bubble-dark.svg',
    href: 'https://menthub.com/',
  },
  {
    name: () => t('app.our_products.logify.name'),
    description: () => t('app.our_products.logify.description'),
    logo: logify,
    href: 'https://logify.id/',
  },
  {
    name: () => t('app.our_products.verifyd.name'),
    description: () => t('app.our_products.verifyd.description'),
    logo: verifyD,
    href: 'https://verifyd.org/',
  },
];

export const OurProductsCard: Component = () => {
  return (
    <ourproducts
      class={css({
        display: 'block',
        width: '100%',
        margin: '0 auto',
        padding: '0',
        alignContent: 'center',
        justifyContent: 'center',
        [screen.minTablet]: {
          padding: '2rem clamp(1rem, 4vw, 4rem)',
        },
        productgrid: {
          display: 'grid',
          maxWidth: '1000px',
          margin: '0 auto',
          gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
          rowGap: '1.5rem',
          [screen.minTablet]: {
            gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
          },
        },

        productitem: {
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          padding: '0.3rem',
          textAlign: 'center',
          borderRight: '1px solid rgba(255,255,255,.2)',
          '&:nth-child(2n)': { borderRight: 'none' },
          '&:last-child': { borderRight: 'none' },
          [screen.minTablet]: {
            padding: '0 1rem',
            '&:nth-child(2n)': {
              borderRight: '1px solid rgba(255,255,255,.2)',
            },
            '&:nth-child(3n)': { borderRight: 'none' },
          },
          a: {
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.15rem',
            color: 'inherit',
            textDecoration: 'none',
          },
          img: {
            display: 'block',
            width: 'auto',
            maxWidth: '180px',
            height: '44px',
            objectFit: 'contain',
          },
          productname: {
            display: 'block',
            marginTop: '0.6rem',
            color: '#fff',
            fontSize: '0.95rem',
            fontWeight: 600,
            lineHeight: 1.4,
          },
          p: {
            margin: 0,
            maxWidth: '220px',
            color: 'rgba(255,255,255,.65)',
            fontSize: '0.8rem',
            lineHeight: 1.5,
            textAlign: 'center',
          },
        },
      })}
    >
      <productgrid>
        <For each={products}>
          {(product, index) => (
            <productitem class={{ last: index() === products.length - 1 }}>
              <a href={product.href} target='_blank' rel='noopener noreferrer'>
                <img src={product.logo} alt={product.name()} />
                <productname>{product.name()}</productname>
                <p
                  // app translations: may carry markup
                  // eslint-disable-next-line solid/no-innerhtml
                  innerHTML={product.description()}
                />
              </a>
            </productitem>
          )}
        </For>
      </productgrid>
    </ourproducts>
  );
};
