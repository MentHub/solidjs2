import { publicApi, routeDef } from '@config/axios';
import type {
  TActivityActivityGetActivity,
  TActivitySearchActivitySuggestions,
} from '@schema/activity';

// `postal_code` is not in the schema's query yet; sent as an extra query param.
export const getSuggestions = (
  request: TActivitySearchActivitySuggestions['req'] & {
    query: { postal_code: string };
  }
) =>
  routeDef<TActivitySearchActivitySuggestions>({
    api: () => publicApi.get('/activity/search', { params: request.query }),
  });

export const getActivity = (request: TActivityActivityGetActivity['req']) =>
  routeDef<TActivityActivityGetActivity>({
    api: () =>
      publicApi.get(
        `/activity/activity/${encodeURIComponent(request.params.activityId)}`
      ),
  });
