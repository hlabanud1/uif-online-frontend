import { api } from '@/lib/api/client';
import type { StaffUser, PaginatedResponse } from '@/types';

export const userService = {
  /**
   * Get all staff users
   */
  async getStaffUsers(page = 0, size = 20): Promise<PaginatedResponse<StaffUser>> {
    const response = await api.get<PaginatedResponse<StaffUser>>(
      `/api/backoffice/staff?page=${page}&size=${size}`
    );
    return response.data;
  },

  /**
   * Get staff user by ID
   */
  async getStaffUserById(userId: string): Promise<StaffUser> {
    const response = await api.get<StaffUser>(`/api/backoffice/staff/${userId}`);
    return response.data;
  },

  /**
   * Create staff user
   */
  async createStaffUser(data: Partial<StaffUser>): Promise<StaffUser> {
    const response = await api.post<StaffUser>('/api/backoffice/staff', data);
    return response.data;
  },

  /**
   * Update staff user
   */
  async updateStaffUser(userId: string, data: Partial<StaffUser>): Promise<StaffUser> {
    const response = await api.put<StaffUser>(`/api/backoffice/staff/${userId}`, data);
    return response.data;
  },

  /**
   * Update staff role
   */
  async updateStaffRole(userId: string, role: string): Promise<StaffUser> {
    const response = await api.patch<StaffUser>(`/api/backoffice/staff/${userId}/role`, { role });
    return response.data;
  },

  /**
   * Toggle staff active status
   */
  async toggleStaffActive(userId: string, active: boolean): Promise<StaffUser> {
    const response = await api.patch<StaffUser>(`/api/backoffice/staff/${userId}/active`, {
      active,
    });
    return response.data;
  },

  /**
   * Delete staff user
   */
  async deleteStaffUser(userId: string): Promise<void> {
    await api.delete(`/api/backoffice/staff/${userId}`);
  },
};
