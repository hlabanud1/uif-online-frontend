import { api } from '@/lib/api/client';
import type { DashboardMetrics, ActivityLog } from '@/types';

export const dashboardService = {
  /**
   * Get dashboard metrics
   */
  async getDashboardMetrics(): Promise<DashboardMetrics> {
    const response = await api.get<DashboardMetrics>('/api/backoffice/dashboard/metrics');
    return response.data;
  },

  /**
   * Get recent activity
   */
  async getRecentActivity(limit = 10): Promise<ActivityLog[]> {
    const response = await api.get<ActivityLog[]>(
      `/api/backoffice/dashboard/activity?limit=${limit}`
    );
    return response.data;
  },

  /**
   * Get staff workload
   */
  async getStaffWorkload(): Promise<any[]> {
    const response = await api.get('/api/backoffice/dashboard/workload');
    return response.data;
  },
};
