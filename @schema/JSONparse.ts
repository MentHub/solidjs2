export const JSONparse = async <T>(str: string): Promise<T> => {
  try {
    return JSON.parse(str) as T;
  } catch {
    throw { error: 'INVALID_JSON' };
  }
};
