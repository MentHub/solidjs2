import {
  appLocales,
  TAppLocale,
  UnicodeSubset,
  unicodeSubset,
} from '@app/locale';
import { preferences } from '@app/utils/preferences';
import { browserTimezone, renderedIntl } from '@config/intl';
import { ZIsoTimezoneHelper } from '@schema/helper/iso-timezone.helper';
import { validateJsonSchema } from '@schema/validateJsonSchema';
import { array, boolean, number, object, string, z } from '@schema/zod';

const ZAppState = object({
  loggedIn: boolean.or(z.literal('iam')),
  fcmTokenHash: string.optional(),
  i18n: object({
    languageInit: boolean,
    language: z.enum(appLocales),
    subset: array(z.enum(Object.keys(unicodeSubset) as UnicodeSubset[])),
    timezone: ZIsoTimezoneHelper,
    currentYear: number,
  }),
  user: object({
    id: number,
    iamId: string,
    name: string,
    username: string,
    pic: object({ 40: string, 120: string, 360: string }),
    country: string,
    ids: z.record(string, string),
  }).optional(),
});

export type TAppState = z.infer<typeof ZAppState>;

/**
 * What the server renders with, and so what the browser hydrates with: a
 * logged-out visitor in the page's language and timezone. The persisted
 * state replaces it once the page is live (`onBrowser` in App.store).
 */
export const initialAppState: TAppState = {
  loggedIn: false,
  i18n: {
    languageInit: false,
    language: (renderedIntl?.locale as TAppLocale | undefined) ?? 'en',
    subset: ['latin'],
    timezone: renderedIntl?.timeZone ?? browserTimezone(),
    currentYear: new Date().getFullYear(),
  },
};

export const readAppState = () =>
  validateJsonSchema(ZAppState, preferences.getJson<TAppState>('appState')) ||
  initialAppState;

export const storeAppState = (state: TAppState) =>
  preferences.setJson('appState', state);
