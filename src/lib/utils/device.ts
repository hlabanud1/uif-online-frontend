import UAParser from 'ua-parser-js';

/**
 * Device information interface
 * NO fingerprinting - only basic device info for display purposes
 */
export interface DeviceInfo {
  deviceType: string;
  operatingSystem: string;
  browser: string;
  userAgent: string;
  deviceName: string;
}

/**
 * Get device information from user agent
 * Uses ua-parser-js to parse user agent string
 *
 * @returns DeviceInfo object with device details
 */
export function getDeviceInfo(): DeviceInfo {
  const parser = new UAParser();
  const result = parser.getResult();

  const deviceType = result.device.type || 'Desktop';
  const os = `${result.os.name || 'Unknown'} ${result.os.version || ''}`.trim();
  const browser = `${result.browser.name || 'Unknown'} ${result.browser.version || ''}`.trim();

  return {
    deviceType,
    operatingSystem: os,
    browser,
    userAgent: navigator.userAgent,
    deviceName: `${os} - ${browser}` // Auto-generated device name
  };
}

/**
 * Get a user-friendly device description
 *
 * @returns Human-readable device description
 */
export function getDeviceDescription(): string {
  const info = getDeviceInfo();
  return `${info.deviceType} (${info.operatingSystem}) - ${info.browser}`;
}

/**
 * Check if the user is on a mobile device
 *
 * @returns true if mobile device, false otherwise
 */
export function isMobileDevice(): boolean {
  const parser = new UAParser();
  const result = parser.getResult();
  return result.device.type === 'mobile' || result.device.type === 'tablet';
}

/**
 * Get browser name
 *
 * @returns Browser name or 'Unknown'
 */
export function getBrowserName(): string {
  const parser = new UAParser();
  const result = parser.getResult();
  return result.browser.name || 'Unknown';
}

/**
 * Get operating system name
 *
 * @returns OS name or 'Unknown'
 */
export function getOSName(): string {
  const parser = new UAParser();
  const result = parser.getResult();
  return result.os.name || 'Unknown';
}
