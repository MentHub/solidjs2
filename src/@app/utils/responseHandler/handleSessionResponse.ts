import { browserTimezone } from '@config/intl';
import { TSessionResource } from '@schema/resources/auth/session.resource';
import { APP_PATH } from '../../const/appPath';
import { AppStore } from '../../data/store/App.store';
import { LocationStore } from '../../data/store/Location.store';

export const handleSessionResponse = async (
  sessionData: TSessionResource,
  redirect: boolean
) => {
  const { setAppStore } = AppStore;
  const { navigate, locationStore } = LocationStore;

  if (sessionData.auth.loggedIn === true) {
    setAppStore('state', 'loggedIn', true);
    setAppStore('state', 'user', {
      id: sessionData.auth.user.id,
      iamId: sessionData.auth.iam.id,
      name: sessionData.auth.iam.name,
      username: sessionData.auth.user.username,
      pic: sessionData.auth.iam.pic,
      country: sessionData.auth.user.country,
      ids: sessionData.auth.user.ids,
    });
    setAppStore('state', 'i18n', 'timezone', sessionData.auth.iam.timezone);

    if (
      locationStore.location?.pathname === APP_PATH.root ||
      (locationStore.path[0] === 'app' && (redirect || !locationStore.path[1]))
    )
      navigate(APP_PATH.userHome);
  } else {
    if ([APP_PATH.root].includes(locationStore.location?.pathname || '/'))
      navigate(APP_PATH.web);
    if (sessionData.auth.loggedIn === 'iam') {
      setAppStore('state', 'loggedIn', 'iam');
      setAppStore('state', {
        user: {
          id: 0,
          iamId: sessionData.auth.iam.id,
          name: sessionData.auth.iam.name,
          pic: sessionData.auth.iam.pic,
          username: '',
          country: sessionData.auth.signup.country,
          ids: {},
        },
      });
      setAppStore('state', 'i18n', 'timezone', sessionData.auth.iam.timezone);
    } else {
      setAppStore('state', 'loggedIn', false);
      setAppStore('state', { user: undefined });
      setAppStore('state', 'i18n', 'timezone', browserTimezone());
    }
  }
};
