import { UAParser } from 'ua-parser-js';
import geoip from 'geoip-lite';

export interface DeviceInfo {
  browser: string;
  browserVersion: string;
  os: string;
  deviceType: 'desktop' | 'mobile' | 'tablet';
}

export interface GeoInfo {
  country: string;
  city: string;
}

export interface ReferrerInfo {
  referrer: string;
  referrerSource: 'direct' | 'google' | 'social' | 'other';
}

/**
 * Parse user agent string to extract device and browser information
 */
export function parseDeviceInfo(userAgent: string): DeviceInfo {
  const parser = new UAParser(userAgent);
  const result = parser.getResult();

  const deviceTypeMap: Record<string, 'desktop' | 'mobile' | 'tablet'> = {
    'mobile': 'mobile',
    'tablet': 'tablet',
    'desktop': 'desktop',
  };

  return {
    browser: result.browser.name || 'Unknown',
    browserVersion: result.browser.version || 'Unknown',
    os: result.os.name || 'Unknown',
    deviceType: (deviceTypeMap[result.device.type || 'desktop'] || 'desktop') as 'desktop' | 'mobile' | 'tablet',
  };
}

/**
 * Get geolocation information from IP address
 */
export function getGeoInfo(ipAddress: string): GeoInfo {
  try {
    const geo = geoip.lookup(ipAddress);
    if (geo) {
      return {
        country: geo.country || 'Unknown',
        city: geo.city || 'Unknown',
      };
    }
  } catch (error) {
    console.error('[Analytics] Failed to lookup geolocation:', error);
  }

  return {
    country: 'Unknown',
    city: 'Unknown',
  };
}

/**
 * Parse referrer to determine source category
 */
export function parseReferrer(referrer: string | undefined): ReferrerInfo {
  if (!referrer) {
    return {
      referrer: 'direct',
      referrerSource: 'direct',
    };
  }

  const referrerLower = referrer.toLowerCase();

  // Check for search engines
  if (referrerLower.includes('google.com') || referrerLower.includes('google.')) {
    return {
      referrer,
      referrerSource: 'google',
    };
  }

  if (
    referrerLower.includes('bing.com') ||
    referrerLower.includes('yahoo.com') ||
    referrerLower.includes('duckduckgo.com')
  ) {
    return {
      referrer,
      referrerSource: 'other',
    };
  }

  // Check for social media
  if (
    referrerLower.includes('facebook.com') ||
    referrerLower.includes('twitter.com') ||
    referrerLower.includes('linkedin.com') ||
    referrerLower.includes('instagram.com') ||
    referrerLower.includes('reddit.com') ||
    referrerLower.includes('tiktok.com')
  ) {
    return {
      referrer,
      referrerSource: 'social',
    };
  }

  return {
    referrer,
    referrerSource: 'other',
  };
}

/**
 * Extract IP address from request headers
 */
export function getClientIp(req: any): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  return req.connection?.remoteAddress || req.socket?.remoteAddress || 'Unknown';
}
