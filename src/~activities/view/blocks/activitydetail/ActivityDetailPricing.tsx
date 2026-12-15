import { Card } from '@app/view/theme/Card';
import { Component, For, Show, css } from '@config/solidjs';

export const ActivityDetailPricing: Component<{
  priceLines: { description: string; amount: string }[];
  priceSummary?: string;
  priceNote?: string;
}> = (props) => {
  const hasSinglePriceWithoutDescription = () =>
    props.priceLines.length === 1 && !props.priceLines[0].description;

  return (
    <Show when={props.priceLines.length > 0 || props.priceNote}>
      <Card
        class={css({
          display: 'flex',
          alignItems: 'flex-start',
          gap: '14px',
          padding: '16px 18px',
          border: '1px solid #dde3de',
          borderRadius: '16px',
          background: 'white',
          color: '#3a4840',
          moneyicon: {
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '34px',
            height: '34px',
            flexShrink: 0,
            fontSize: '14px',
            color: '#2f6b4a',
            background: '#e3efe7',
            borderRadius: '10px',
          },
          pricingbody: {
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            flex: 1,
            minWidth: 0,
          },
          pricingtitle: {
            display: 'flex',
            flexDirection: 'column',
            gap: '2px',
            strong: {
              fontSize: '0.95rem',
              fontWeight: 500,
              lineHeight: '1.3',
              color: '#26332b',
            },
            pricingnote: {
              display: 'block',
              color: '#5b6a61',
              fontSize: '14px',
              lineHeight: '1.3',
            },
          },
          pricingdivider: {
            display: 'block',
            height: '1px',
            background: '#e6eae6',
          },
          ul: {
            display: 'grid',
            gap: '8px',
            margin: '0',
            padding: '0',
            listStyleType: 'none',
            li: {
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              fontSize: '0.875rem',
              lineHeight: '1.4',
              color: '#3a4840',
              i: {
                flexShrink: 0,
                fontSize: '12px',
                color: '#2f6b4a',
              },
            },
          },
        })}
        aria-label={props.priceNote}
      >
        <moneyicon>
          <i class='fa fa-tag' aria-hidden='true' />
        </moneyicon>

        <pricingbody>
          <pricingtitle>
            <strong>
              {props.priceSummary ||
                (hasSinglePriceWithoutDescription()
                  ? props.priceLines[0].amount
                  : props.priceNote)}
            </strong>
            <Show when={props.priceSummary && props.priceNote}>
              <pricingnote>{props.priceNote}</pricingnote>
            </Show>
          </pricingtitle>

          <Show
            when={
              props.priceLines.length > 0 && !hasSinglePriceWithoutDescription()
            }
          >
            <pricingdivider />
            <ul>
              <For each={props.priceLines}>
                {(line) => (
                  <li>
                    <i class='fa fa-check' aria-hidden='true' />
                    <span>
                      {line.amount}
                      {line.description ? `, ${line.description}` : ''}
                    </span>
                  </li>
                )}
              </For>
            </ul>
          </Show>
        </pricingbody>
      </Card>
    </Show>
  );
};
