import { _error } from '../_log';

export const errorHandler = (
  message: string | Event,
  _source: string | undefined,
  _lineno: number | undefined,
  _colno: number | undefined,
  error: Error | undefined
) => {
  _error('caught', 'Uncaught Error:', error || message);
  return true;
};
