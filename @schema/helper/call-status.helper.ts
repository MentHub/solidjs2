import { z } from '@schema/zod';

export const ZCallStatusHelper = z.enum([
  'Requested',
  'Withdrawn',
  'Rejected',
  'Confirmed',
  'Cancelled',
  'NoneJoined',
  'MentorJoined',
  'MenteeJoined',
  'BothJoined',
  'CallOngoing',
  'CallReconnecting',
  'MentorDropped',
  'MenteeDropped',
  'CallCompleted',
  'MentorNoShow',
  'MenteeNoShow',
  'Expired',
  'CallCancelled',
]);
export type TCallStatus = z.infer<typeof ZCallStatusHelper>;

/**
  ft('schedule.status.Requested')
  ft('schedule.status.Withdrawn')
  ft('schedule.status.Rejected')
  ft('schedule.status.Confirmed')
  ft('schedule.status.Cancelled')
  ft('schedule.status.NoneJoined')
  ft('schedule.status.MentorJoined')
  ft('schedule.status.MenteeJoined')
  ft('schedule.status.BothJoined')
  ft('schedule.status.CallOngoing')
  ft('schedule.status.CallReconnecting')
  ft('schedule.status.MentorDropped')
  ft('schedule.status.MenteeDropped')
  ft('schedule.status.CallCompleted')
  ft('schedule.status.MentorNoShow')
  ft('schedule.status.MenteeNoShow')
  ft('schedule.status.Expired')
  ft('schedule.status.CallCancelled')
*/
