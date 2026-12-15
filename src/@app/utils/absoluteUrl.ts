export function absoluteUrl(url: string = '') {
  if (/^(https?:)?\/\//i.test(url)) return url;

  return '//' + url;
}
