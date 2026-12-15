import { authdApi, routeDef } from '@config/axios';
import { TAppLanguageUpdateLanguage } from '@schema/app';

export const updateAppLanguage = (request: TAppLanguageUpdateLanguage['req']) =>
  routeDef<TAppLanguageUpdateLanguage>({
    api: () => authdApi.patch(`/app/language`, request.body),
  });
