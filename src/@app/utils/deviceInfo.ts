// Device detection from the user agent. The values cannot change during a
// session, so they are computed once at module load and exported as plain data.
//
// To support more platforms, add a member to TDeviceOS and a matching check in
// detectOS; consumers switching on `deviceInfo.os` get a type error for the
// new case.

type TDeviceOS = 'android' | 'ios' | 'other';

type TDeviceInfo = {
  os: TDeviceOS;
  isAndroid: boolean;
  isIOS: boolean;
};

type TNavigatorLike = Pick<Navigator, 'userAgent' | 'maxTouchPoints'>;

const detectOS = (nav: TNavigatorLike): TDeviceOS => {
  const userAgent = nav.userAgent;

  if (/android/i.test(userAgent)) return 'android';

  // iPadOS 13+ sends a desktop Mac user agent; touch support tells them apart.
  if (
    /iphone|ipad|ipod/i.test(userAgent) ||
    (/macintosh/i.test(userAgent) && nav.maxTouchPoints > 1)
  ) {
    return 'ios';
  }

  return 'other';
};

export const detectDevice = (nav?: TNavigatorLike): TDeviceInfo => {
  const os = nav ? detectOS(nav) : 'other';
  return Object.freeze({
    os,
    isAndroid: os === 'android',
    isIOS: os === 'ios',
  });
};

export const deviceInfo: TDeviceInfo = detectDevice(
  typeof navigator === 'undefined' ? undefined : navigator
);
