export const SITE_URL = 'https://www.floodrop.com';

export function absoluteUrl(path: string) {
  return new URL(path, SITE_URL).toString();
}
