import { object, string, z } from '@schema/zod';
import { ZNetworkingCardResource } from './card.resource';

export const ZCardsBriefResource = object({
  cardId: string,
  profileImage: string,
  coverImage: string,
  companyLogo: string,
  designation: string,
  company: string,
  name: string,
  cardPic: string,
  privacy: ZNetworkingCardResource.shape.privacy.pick({
    call: true,
    message: true,
  }),
});

export type TCardsBriefResource = z.infer<typeof ZCardsBriefResource>;
