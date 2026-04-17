import { api } from '@/lib/api/client';
import type { FraudAlert, PaginatedResponse } from '@/types';

export const fraudService = {
  /**
   * Get fraud alerts
   */
  async getFraudAlerts(page = 0, size = 20): Promise<PaginatedResponse<FraudAlert>> {
    const response = await api.get<PaginatedResponse<FraudAlert>>(
      `/api/backoffice/fraud/alerts?page=${page}&size=${size}`
    );
    return response.data;
  },

  /**
   * Get fraud alert by ID
   */
  async getFraudAlertById(alertId: string): Promise<FraudAlert> {
    const response = await api.get<FraudAlert>(`/api/backoffice/fraud/alerts/${alertId}`);
    return response.data;
  },

  /**
   * Update fraud alert status
   */
  async updateAlertStatus(alertId: string, status: string, notes?: string): Promise<FraudAlert> {
    const response = await api.patch<FraudAlert>(
      `/api/backoffice/fraud/alerts/${alertId}/status`,
      { status, notes }
    );
    return response.data;
  },

  /**
   * Assign fraud alert to investigator
   */
  async assignAlert(alertId: string, investigatorId: string): Promise<FraudAlert> {
    const response = await api.post<FraudAlert>(
      `/api/backoffice/fraud/alerts/${alertId}/assign`,
      { investigatorId }
    );
    return response.data;
  },
};
