export const isValidUrl = (url: string) => {
  try {
    const parsed = new URL(/^https?:\/\//i.test(url) ? url : `https://${url}`);

    return (
      ['http:', 'https:'].includes(parsed.protocol) &&
      /^[a-z0-9-]+(\.[a-z0-9-]+)+$/i.test(parsed.hostname)
    );
  } catch {
    return false;
  }
};
