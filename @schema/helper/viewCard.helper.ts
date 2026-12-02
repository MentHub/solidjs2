import { ZNetworkingCardResource } from '@schema/resources/networking/card.resource';
import { array, number, object, string, z } from '@schema/zod';

const myCard = object({
  state: z.literal('my'),
  card: ZNetworkingCardResource,
  cardName: string,
});

const shareCard = object({
  state: z.literal('share'),
  cardsRelation: array(
    object({
      cardId: string,
      tagId: array(string),
      relation: z.enum(['connection', 'followed', 'following']),
    })
  ),
  card: ZNetworkingCardResource,
});

const exchangeCard = object({
  state: z.literal('exchange'),
  cardsRelation: array(
    object({
      cardId: string,
      tagId: array(string),
      relation: z.enum(['connection', 'followed', 'following']),
    })
  ),
  card: ZNetworkingCardResource,
  accessTmac: object({
    code: string,
    time: number,
  }),
});

export const ZViewCardHelper = z.discriminatedUnion('state', [
  myCard,
  shareCard,
  exchangeCard,
]);

export type TViewCardHelper = z.infer<typeof ZViewCardHelper>;
