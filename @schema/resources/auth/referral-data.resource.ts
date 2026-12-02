import { TTaskBenefitTypeEnum } from './task.resource';

export type TReferralDataResource = {
  groupId: TUuid;
  userId: number;
  tree: number;
  expiry: number;
  benefit?: { type: TTaskBenefitTypeEnum; value: number };
  unlockGroup?: string;
  iamIds: Record<number, string>;
  total: number;
  available: number;
  complete: Record<string, number>;
};

export type TClaimedReferralData = Pick<
  TReferralDataResource,
  'groupId' | 'userId' | 'tree' | 'expiry' | 'benefit' | 'unlockGroup'
> & {
  taskIndex: number;
};
