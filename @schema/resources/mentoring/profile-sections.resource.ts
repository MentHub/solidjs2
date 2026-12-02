import { ZCityCountryHelper } from '@schema/helper/city.helper';
import { ZIsoCountryHelper } from '@schema/helper/iso-country.helper';
import { ZIsoLanguageHelper } from '@schema/helper/iso-language.helper';
import { ZTimeYearHelper } from '@schema/helper/time-year.helper';
import { ZUrlHelper } from '@schema/helper/url.helper';
import { ZUuidHelper } from '@schema/helper/uuid.helper';
import { array, boolean, ft, number, object, string, z } from '@schema/zod';

export const ZProfileSection = {
  about: object({
    bio: string,
    city: ZCityCountryHelper,
  }),
  achievement: object({
    id: ZUuidHelper,
    achievement: string.min(3, ft('mentoring.profile.achievement_min_3char')),
    year: ZTimeYearHelper,
    link: ZUrlHelper.optional(),
  }),
  skill: object({
    skill: string.min(2, ft('mentoring.profile.skill_min_2char')),
    expertise: number.min(1).max(10),
  }),
  study: object({
    id: ZUuidHelper,
    institute: string.min(3, ft('mentoring.profile.study.institute_min_3char')),
    course: string.min(2, ft('mentoring.profile.study.course_min_2char')),
    start: ZTimeYearHelper,
    end: ZTimeYearHelper,
    country: ZIsoCountryHelper,
  }),
  work: object({
    id: ZUuidHelper,
    company: string.min(2, ft('mentoring.profile.work.company_min_2char')),
    designation: string,
    start: ZTimeYearHelper,
    end: ZTimeYearHelper.optional(),
    remote: boolean,
    country: ZIsoCountryHelper,
  }),
  move: object({
    id: ZUuidHelper,
    from: ZCityCountryHelper,
    to: ZCityCountryHelper,
    year: ZTimeYearHelper,
  }),
  language: object({
    ln: ZIsoLanguageHelper,
    score: number.min(1).max(10),
  }),
  // _influence: object({
  //   id: ZUuidHelper,
  //   type: z.enum(['social', 'business', 'virtual', 'investment']),
  //   influence: string,
  //   humanCount: string,
  //   year: ZTimeYearHelper,
  //   link: ZUrlHelper,
  // }),
};
export type TProfileSection = {
  achievement: z.infer<typeof ZProfileSection.achievement>;
  skill: z.infer<typeof ZProfileSection.skill>;
  study: z.infer<typeof ZProfileSection.study>;
  work: z.infer<typeof ZProfileSection.work>;
  move: z.infer<typeof ZProfileSection.move>;
  language: z.infer<typeof ZProfileSection.language>;
};

export const ZProfileSectionsResource = object({
  about: ZProfileSection.about,
  achievement: array(ZProfileSection.achievement),
  skill: array(ZProfileSection.skill),
  move: array(ZProfileSection.move),
  study: array(ZProfileSection.study),
  work: array(ZProfileSection.work),
  language: array(ZProfileSection.language),
});
export type TProfileSectionsResource = z.infer<typeof ZProfileSectionsResource>;
