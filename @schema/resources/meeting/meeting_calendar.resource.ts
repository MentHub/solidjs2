import { ZWeekAvailabilityHelper } from '@schema/helper/availability.helper';
import { ZCurrencyHelper } from '@schema/helper/currency.helper';
import { ZIsoDateHelper } from '@schema/helper/iso-date.helper';
import { ZIsoTimezoneHelper } from '@schema/helper/iso-timezone.helper';
import { array, boolean, ft, number, object, string, z } from '@schema/zod';

const ZMeetingCalendarLocationTypes = z.enum(['online', 'phone', 'in_person']);
const ZMeetingCalendarBookingAccess = z.enum(['public', 'contacts', 'company']);

const ZMeetingCalendarBookingFormSchema = array(
  object({
    question: string,
    isRequired: boolean,
    type: z.enum([
      'text',
      'textarea',
      'number',
      'email',
      'phone',
      'url',
      'date',
      'checkbox',
      'dropdown',
      'radio',
    ]),
    options: array(string).optional(),
  })
);

export const ZMeetingCalendarResource = object({
  calendarId: string,
  title: string.min(1, ft('card.calendar.title.required')),
  description: string,
  theme: string,
  access: ZMeetingCalendarBookingAccess, // default = 'public'
  location_types: array(ZMeetingCalendarLocationTypes), // default = ['online']
  availability: object({
    schedule: object({
      timezone: ZIsoTimezoneHelper,
      start: ZIsoDateHelper.optional(),
      end: ZIsoDateHelper.optional(),
      event_calendar: boolean,
      duration_minutes: z.enum(['15', '30', '45', '60']),
      weekly_availability: ZWeekAvailabilityHelper.refine(
        (week) => week.some((day) => day.length > 0),
        ft('card.calendar.timeslots.required')
      ),
    }),
    rules: object({
      bookable_days_ahead: number,
      minimum_notice_minutes: number,
      buffer_minutes: z.enum(['0', '15', '30', '45', '60']), // default = 0
      max_day_meetings: number.optional(),
      slot_interval_minutes: z.enum(['15', '30', '45', '60']), // default = 15
    }),
  }),
  booking_form: ZMeetingCalendarBookingFormSchema,
  payment: object({
    amount: number,
    currency: ZCurrencyHelper,
    buyer_pays_fee: boolean,
  }).optional(),
});
export type TMeetingCalendarResource = z.infer<typeof ZMeetingCalendarResource>;
