// App Store URLs (placeholders - TODO: Replace with actual URLs)
export const APP_STORE_URL = 'https://apps.apple.com/app/bblbites'; // TODO: Replace
export const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.bblbites.app'; // TODO: Replace

// Base URL
export const BASE_URL = 'https://bblbites.com';

// Platform detection
export function detectPlatform(userAgent: string): 'ios' | 'android' | 'other' {
  const ua = userAgent.toLowerCase();
  if (ua.includes('iphone') || ua.includes('ipad') || ua.includes('ipod')) {
    return 'ios';
  }
  if (ua.includes('android')) {
    return 'android';
  }
  return 'other';
}

// Query parameter helpers
export function preserveUtmParams(url: string, existingParams?: URLSearchParams): string {
  const newUrl = new URL(url);
  if (existingParams) {
    existingParams.forEach((value, key) => {
      if (key.startsWith('utm_')) {
        newUrl.searchParams.set(key, value);
      }
    });
  }
  return newUrl.toString();
}

export function getUtmParams(searchParams: URLSearchParams): URLSearchParams {
  const utmParams = new URLSearchParams();
  searchParams.forEach((value, key) => {
    if (key.startsWith('utm_')) {
      utmParams.set(key, value);
    }
  });
  return utmParams;
}

