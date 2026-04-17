import { api } from '@/lib/api/client';
import type { Report, ReportFilters, PaginatedResponse } from '@/types';

export const reportService = {
  /**
   * Generate report
   */
  async generateReport(filters: ReportFilters): Promise<Report> {
    const response = await api.post<Report>('/api/backoffice/reports/generate', filters);
    return response.data;
  },

  /**
   * Get reports history
   */
  async getReports(page = 0, size = 20): Promise<PaginatedResponse<Report>> {
    const response = await api.get<PaginatedResponse<Report>>(
      `/api/backoffice/reports?page=${page}&size=${size}`
    );
    return response.data;
  },

  /**
   * Download report
   */
  async downloadReport(reportId: string, fileName: string): Promise<void> {
    await api.download(`/api/backoffice/reports/${reportId}/download`, fileName);
  },
};
