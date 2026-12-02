import { ZWeekAvailabilityHelper } from '@schema/helper/availability.helper';
import { ZIsoTimezoneHelper } from '@schema/helper/iso-timezone.helper';
import { boolean, number, object, z } from '@schema/zod';
import { ZUserResource } from '../user/user.resource';
import { ZProfileSectionsResource } from './profile-sections.resource';

export const ZProfileMetrics = object({
  calls: number,
  duration: number,
  bcc: number,
});
export type TProfileMetrics = z.infer<typeof ZProfileMetrics>;

export const ZProfileResource = object({
  user: ZUserResource,
  profile: ZProfileSectionsResource,
  isMentoring: boolean,
  timezone: ZIsoTimezoneHelper,
  schedule: ZWeekAvailabilityHelper,
  metric: ZProfileMetrics,
});
export type TProfileResource = z.infer<typeof ZProfileResource>;
