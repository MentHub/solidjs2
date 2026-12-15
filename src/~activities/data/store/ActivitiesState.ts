import { preferences } from '@app/utils/preferences';
import { ZActivitySearchActivitySearch } from '@schema/activity';
import { validateJsonSchema } from '@schema/validateJsonSchema';
import { object, z } from '@schema/zod';

const ZActivityState = object({
  fixed: ZActivitySearchActivitySearch.req.shape.body.shape.fixed,
});

export type TActivityState = z.infer<typeof ZActivityState>;

/** SSR and hydration render with this; the persisted state loads once live. */
export const initialActivityState: TActivityState = {
  fixed: { country: 'CA', distance: 5 },
};

export const readActivityState = () => {
  return (
    validateJsonSchema(ZActivityState, preferences.getJson('activityState')) ||
    initialActivityState
  );
};

export const storeActivityState = (state: TActivityState) =>
  preferences.setJson('activityState', state);
