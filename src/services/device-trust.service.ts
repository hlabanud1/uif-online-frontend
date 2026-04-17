import apiClient from '@/lib/api/client';
import { DeviceInfo } from '@/lib/utils/device';

/**
 * Request to register a trusted device
 */
export interface RegisterDeviceRequest extends DeviceInfo {
  userId: string;
}

/**
 * Trusted device information
 */
export interface TrustedDevice {
  id: string;
  userId: string;
  deviceName: string;
  deviceType: string;
  operatingSystem: string;
  browser: string;
  lastUsed: string;
  trusted: boolean;
  createdAt: string;
}

/**
 * Device trust service for managing trusted devices
 * Integrates with Spring Boot backend device trust endpoints
 */
export const deviceTrustService = {
  /**
   * POST /api/devices/trust
   * Register a trusted device for a user
   *
   * @param request - Device information and user ID
   * @returns Promise<TrustedDevice> - Registered trusted device
   */
  register: async (request: RegisterDeviceRequest): Promise<TrustedDevice> => {
    const response = await apiClient.post<TrustedDevice>('/devices/trust', request);
    return response.data;
  },

  /**
   * GET /api/devices/{userId}/trusted
   * Get all trusted devices for a user
   *
   * @param userId - The user ID
   * @returns Promise<TrustedDevice[]> - List of trusted devices
   */
  getTrustedDevices: async (userId: string): Promise<TrustedDevice[]> => {
    const response = await apiClient.get<TrustedDevice[]>(`/devices/${userId}/trusted`);
    return response.data;
  },

  /**
   * DELETE /api/devices/{userId}/trusted/{deviceId}
   * Remove a trusted device
   *
   * @param userId - The user ID
   * @param deviceId - The device ID to remove
   * @returns Promise<void>
   */
  removeTrustedDevice: async (userId: string, deviceId: string): Promise<void> => {
    await apiClient.delete(`/devices/${userId}/trusted/${deviceId}`);
  },

  /**
   * PUT /api/devices/{userId}/trusted/{deviceId}
   * Update trusted device information
   *
   * @param userId - The user ID
   * @param deviceId - The device ID
   * @param deviceName - New device name
   * @returns Promise<TrustedDevice>
   */
  updateTrustedDevice: async (
    userId: string,
    deviceId: string,
    deviceName: string
  ): Promise<TrustedDevice> => {
    const response = await apiClient.put<TrustedDevice>(
      `/devices/${userId}/trusted/${deviceId}`,
      { deviceName }
    );
    return response.data;
  },

  /**
   * GET /api/devices/{userId}/current
   * Check if current device is trusted
   *
   * @param userId - The user ID
   * @param deviceInfo - Current device information
   * @returns Promise<boolean> - True if device is trusted
   */
  isDeviceTrusted: async (userId: string, deviceInfo: DeviceInfo): Promise<boolean> => {
    try {
      const trustedDevices = await deviceTrustService.getTrustedDevices(userId);

      // Check if current device matches any trusted device
      return trustedDevices.some(
        (device) =>
          device.operatingSystem === deviceInfo.operatingSystem &&
          device.browser === deviceInfo.browser &&
          device.deviceType === deviceInfo.deviceType &&
          device.trusted
      );
    } catch (error) {
      console.error('Failed to check device trust status:', error);
      return false;
    }
  },

  /**
   * Find matching trusted device
   *
   * @param userId - The user ID
   * @param deviceInfo - Current device information
   * @returns Promise<TrustedDevice | null> - Matching device or null
   */
  findMatchingDevice: async (
    userId: string,
    deviceInfo: DeviceInfo
  ): Promise<TrustedDevice | null> => {
    try {
      const trustedDevices = await deviceTrustService.getTrustedDevices(userId);

      return (
        trustedDevices.find(
          (device) =>
            device.operatingSystem === deviceInfo.operatingSystem &&
            device.browser === deviceInfo.browser &&
            device.deviceType === deviceInfo.deviceType
        ) || null
      );
    } catch (error) {
      console.error('Failed to find matching device:', error);
      return null;
    }
  },

  /**
   * Remove all trusted devices for a user
   *
   * @param userId - The user ID
   * @returns Promise<void>
   */
  removeAllTrustedDevices: async (userId: string): Promise<void> => {
    try {
      const devices = await deviceTrustService.getTrustedDevices(userId);
      await Promise.all(
        devices.map((device) => deviceTrustService.removeTrustedDevice(userId, device.id))
      );
    } catch (error) {
      console.error('Failed to remove all trusted devices:', error);
      throw error;
    }
  }
};

export default deviceTrustService;
