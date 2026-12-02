import { number, object, string, z } from '@schema/zod';

const ZCallParticipant = object({
  id: number,
  state: z.enum(['ringing', 'joined', 'left']),
  onlineTime: number,
  name: string,
  pic: string,
});

export type TCallParticipant = z.infer<typeof ZCallParticipant>;

export const ZOneToOneCallResource = object({
  caller: ZCallParticipant,
  callee: ZCallParticipant,
  type: z.enum(['audio', 'video']),
  status: z.enum(['ringing', 'connecting', 'connected', 'ended']),
  statusTime: number,
  webrtcState: z.enum([
    'waiting',
    'offer',
    'answer',
    'ice-candidate',
    'connected',
    'failed',
  ]),
});

export type TOneToOneCallResource = z.infer<typeof ZOneToOneCallResource>;
