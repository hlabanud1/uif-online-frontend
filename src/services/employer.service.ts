import { api } from '@/lib/api/client';
import type { Employer, EmployerSearchFilters, PaginatedResponse } from '@/types';

export const employerService = {
  /**
   * Search employers
   */
  async searchEmployers(filters: EmployerSearchFilters): Promise<PaginatedResponse<Employer>> {
    const params = new URLSearchParams();

    if (filters.uifNumber) params.append('uifNumber', filters.uifNumber);
    if (filters.registrationNumber) params.append('registrationNumber', filters.registrationNumber);
    if (filters.tradingName) params.append('tradingName', filters.tradingName);
    if (filters.employerType) params.append('employerType', filters.employerType);
    if (filters.status) params.append('status', filters.status);
    if (filters.verificationStatus) params.append('verificationStatus', filters.verificationStatus);
    params.append('page', (filters.page || 0).toString());
    params.append('size', (filters.size || 20).toString());

    const response = await api.get<PaginatedResponse<Employer>>(
      `/api/backoffice/employers?${params.toString()}`
    );
    return response.data;
  },

  /**
   * Get employer by ID
   */
  async getEmployerById(employerId: string): Promise<Employer> {
    const response = await api.get<Employer>(`/api/backoffice/employers/${employerId}`);
    return response.data;
  },

  /**
   * Get employer by UIF number
   */
  async getEmployerByUifNumber(uifNumber: string): Promise<Employer> {
    const response = await api.get<Employer>(`/api/backoffice/employers/uif/${uifNumber}`);
    return response.data;
  },

  /**
   * Update employer details
   */
  async updateEmployer(employerId: string, data: Partial<Employer>): Promise<Employer> {
    const response = await api.put<Employer>(
      `/api/backoffice/employers/${employerId}`,
      data
    );
    return response.data;
  },

  /**
   * Update verification status
   */
  async updateVerificationStatus(
    employerId: string,
    status: string,
    notes?: string
  ): Promise<Employer> {
    const response = await api.patch<Employer>(
      `/api/backoffice/employers/${employerId}/verification`,
      { status, notes }
    );
    return response.data;
  },

  /**
   * Update risk rating
   */
  async updateRiskRating(employerId: string, riskRating: string, notes?: string): Promise<Employer> {
    const response = await api.patch<Employer>(
      `/api/backoffice/employers/${employerId}/risk-rating`,
      { riskRating, notes }
    );
    return response.data;
  },

  /**
   * Freeze employer account
   */
  async freezeAccount(employerId: string, reason: string): Promise<void> {
    await api.post(`/api/backoffice/employers/${employerId}/freeze`, { reason });
  },

  /**
   * Unfreeze employer account
   */
  async unfreezeAccount(employerId: string): Promise<void> {
    await api.post(`/api/backoffice/employers/${employerId}/unfreeze`);
  },
};
