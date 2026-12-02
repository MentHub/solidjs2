import { array, boolean, number, object, string, z } from '@schema/zod';
import { ZMeetingCalendarResource } from '../meeting/meeting_calendar.resource';

const ZVisibilityType = z.enum(['contacts', 'public']);
const ZCardContactType = {
  email: object({
    type: z.literal('email'),
    contact: string,
  }),
  phone: object({
    type: z.literal('phone'),
    contact: string,
    cc: string,
    isd: number,
  }),
  address: object({
    type: z.literal('address'),
    contact: object({
      address: string.optional(),
      city: string.optional(),
      state: string.optional(),
      country: string.optional(),
      zipcode: string.optional(),
      lat: string.optional(),
      lng: string.optional(),
    }),
  }),
};

const ZCardCalendar = object({
  calendarId: ZMeetingCalendarResource.shape.calendarId,
  title: ZMeetingCalendarResource.shape.title,
  theme: ZMeetingCalendarResource.shape.theme,
  schedule: ZMeetingCalendarResource.shape.availability.shape.schedule.pick({
    duration_minutes: true,
    start: true,
    end: true,
    event_calendar: true,
    timezone: true,
  }),
  access: ZMeetingCalendarResource.shape.access,
});

const ZCardSection = {
  link: object({
    type: z.literal('links'),
    heading: string,
    links: array(
      object({
        title: string,
        description: string,
        url: string,
        icon: string.optional(),
      })
    ),
  }),
  socialLink: object({
    type: z.literal('social-links'),
    heading: string,
    links: array(
      object({
        url: string,
      })
    ),
  }),
  document: object({
    type: z.literal('documents'),
    heading: string,
    files: array(
      object({
        url: string,
        type: string,
        label: string,
        size: number,
        date: number,
      })
    ),
  }),
  groupedLink: object({
    type: z.literal('grouped-links'),
    heading: string,
    description: string,
    subsections: array(
      object({
        heading: string,
        links: array(
          object({
            label: string,
            url: string,
            icon: string.optional(),
            description: string,
          })
        ),
      })
    ),
  }),
};

export const ZNetworkingCardResource = object({
  cardId: string,
  theme: string,
  description: string,
  coverImage: string,
  user: object({
    name: string,
    designation: string,
    profileImage: string,
  }),
  privacy: object({
    searchable: boolean,
    call: ZVisibilityType,
    message: ZVisibilityType,
  }),
  work: object({ company: string, logo: string }),
  contact: array(
    z.discriminatedUnion('type', [
      ZCardContactType.email,
      ZCardContactType.phone,
      ZCardContactType.address,
    ])
  ),
  meetingCalendar: array(ZCardCalendar),
  sections: array(
    z.discriminatedUnion('type', [
      ZCardSection.link,
      ZCardSection.socialLink,
      ZCardSection.document,
      ZCardSection.groupedLink,
    ])
  ),
});
export type TNetworkingCardResource = z.infer<typeof ZNetworkingCardResource>;
