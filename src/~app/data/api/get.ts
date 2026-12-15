import { authdApi, routeDef } from '@config/axios';
import { TAppRealtimeRealtime } from '@schema/app';

export const getRealtime = () =>
  routeDef<TAppRealtimeRealtime>({
    api: () => authdApi.get(`/app/realtime`),
    ws: {
      method: 'get',
      route: '/app/realtime',
    },
  });
