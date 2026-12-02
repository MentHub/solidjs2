import { ZTaskGroup } from '@schema/resources/auth/task.resource';
import { array, number, object, z } from '@schema/zod';

export const ZBalanceResource = object({
  available: number,
  locked: number,
  tasks: array(ZTaskGroup),
});

export type TBalanceResource = z.infer<typeof ZBalanceResource>;
