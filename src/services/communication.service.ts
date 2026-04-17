import { api } from '@/lib/api/client';
import type { Communication, PaginatedResponse } from '@/types';

export const communicationService = {
  /**
   * Send email
   */
  async sendEmail(
    recipientId: string,
    subject: string,
    message: string,
    templateId?: string
  ): Promise<Communication> {
    const response = await api.post<Communication>('/api/backoffice/communications/email', {
      recipientId,
      subject,
      message,
      templateId,
    });
    return response.data;
  },

  /**
   * Send SMS
   */
  async sendSms(recipientId: string, message: string, templateId?: string): Promise<Communication> {
    const response = await api.post<Communication>('/api/backoffice/communications/sms', {
      recipientId,
      message,
      templateId,
    });
    return response.data;
  },

  /**
   * Get communication history
   */
  async getCommunicationHistory(
    recipientId: string,
    page = 0,
    size = 20
  ): Promise<PaginatedResponse<Communication>> {
    const response = await api.get<PaginatedResponse<Communication>>(
      `/api/backoffice/communications?recipientId=${recipientId}&page=${page}&size=${size}`
    );
    return response.data;
  },
};
