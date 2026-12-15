import { _log } from './_log';

export const storageHandler = (event: StorageEvent) => {
  // track changes made to localstorage by other tabs

  _log(event);
};
