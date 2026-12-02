import {
  TTaskBenefitTypeEnum,
  TTaskTypeEnum,
} from '@schema/resources/auth/task.resource';
import { TUserCoinsResource } from './user-coins.resource';

type Progress0 = {
  referralCode: string;
  data: {
    city: string;
    country: TCountryISO;
    isd: number;
    phone: string;
    language: TLanguageISO;
  };
  active: boolean;
  updated: TEpochMs;
};
type Progresss1 = {
  referral: {
    groupId: TUuid;
    tree: number;
    userId: number;
    taskIndex: number;
    expiry: number;
    benefit?: { type: TTaskBenefitTypeEnum; value: number };
    unlockGroup?: string;
  };
};
type Progress2 = {
  userId: number;
  bccId: number;
  task: {
    group_ids: Record<TTaskTypeEnum, TUuid>;
    refer_code: string;
  };
  userCoins: TUserCoinsResource;
};

export type TSignupProgressResource =
  | ({ step: 0 } & Progress0)
  | ({ step: 1 } & Progress0 & Progresss1)
  | ({ step: 2 } & Progress0 & Progresss1 & Progress2)
  | ({ step: 3 } & Progress0 & Progresss1 & Progress2)
  | ({ step: 4 } & Progress0 & Progresss1 & Progress2)
  | ({ step: 5 } & Progress0 & Progresss1 & Progress2)
  | ({ step: 6 } & Progress0 & Progresss1 & Progress2)
  | ({ step: 7 } & Progress0 & Progresss1 & Progress2)
  | ({ step: 8 } & Progress0 & Progresss1 & Progress2)
  | ({ step: 9 } & Progress0 & Progresss1 & Progress2)
  | ({ step: 10 } & Progress0 & Progresss1 & Progress2);
