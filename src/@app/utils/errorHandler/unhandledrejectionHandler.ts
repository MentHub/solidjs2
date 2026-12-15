import { _error } from '../_log';

export const unhandledrejectionHandler = (event: PromiseRejectionEvent) => {
  _error('caught', 'Unhandled Promise Rejection:', event.reason);
};
