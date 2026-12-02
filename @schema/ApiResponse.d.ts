declare type TCurrencyISO = string;
declare type TCountryISO = string;
declare type TLanguageISO = string;
declare type TTimezoneISO = string;
declare type TCity = string;
declare type TYear = number;
declare type TDate = string;
declare type TMinute = number;
declare type THhMmAp = string;
declare type TEpoch = number;
declare type TEpochMs = number;
declare type TUuid = string;
declare type TUrl = string;
declare type TColorHex = string;
declare type TPhone = { cc: TCountryISO; isd: number; phone: string };

declare type TApiResponse<D> = { success?: boolean } & TApiResponseObject<D>;

declare type TApiResponseObject<D> = Partial<{
  data: D;
  message: string;
  error: TApiResponseError;
}>;

declare type TApiResponseError = Partial<{
  notfound: boolean;
  noaccess: boolean;
  requirelogin: boolean;
  request: Record<string, string>;
  response: any;
}>;
