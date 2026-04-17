import { api } from '@/lib/api/client';
import type {
  BackofficeCase,
  CaseSearchFilters,
  PaginatedResponse,
  CaseDecision,
  WorkQueueItem,
} from '@/types';

export const caseService = {
  /**
   * Get all cases with filters
   */
  async getCases(filters: CaseSearchFilters): Promise<PaginatedResponse<BackofficeCase>> {
    const params = new URLSearchParams();

    if (filters.caseNumber) params.append('caseNumber', filters.caseNumber);
    if (filters.type) params.append('type', filters.type);
    if (filters.status) params.append('status', filters.status);
    if (filters.priority) params.append('priority', filters.priority);
    if (filters.assignedTo) params.append('assignedTo', filters.assignedTo);
    if (filters.dateFrom) params.append('dateFrom', filters.dateFrom);
    if (filters.dateTo) params.append('dateTo', filters.dateTo);
    if (filters.employerName) params.append('employerName', filters.employerName);
    params.append('page', (filters.page || 0).toString());
    params.append('size', (filters.size || 20).toString());

    const response = await api.get<PaginatedResponse<BackofficeCase>>(
      `/api/backoffice/cases?${params.toString()}`
    );
    return response.data;
  },

  /**
   * Get case by ID
   */
  async getCaseById(caseId: string): Promise<BackofficeCase> {
    const response = await api.get<BackofficeCase>(`/api/backoffice/cases/${caseId}`);
    return response.data;
  },

  /**
   * Create new case
   */
  async createCase(data: Partial<BackofficeCase>): Promise<BackofficeCase> {
    const response = await api.post<BackofficeCase>('/api/backoffice/cases', data);
    return response.data;
  },

  /**
   * Update case status
   */
  async updateCaseStatus(caseId: string, status: string): Promise<BackofficeCase> {
    const response = await api.patch<BackofficeCase>(
      `/api/backoffice/cases/${caseId}/status`,
      { status }
    );
    return response.data;
  },

  /**
   * Assign case to staff member
   */
  async assignCase(caseId: string, staffId: string): Promise<BackofficeCase> {
    const response = await api.post<BackofficeCase>(
      `/api/backoffice/cases/${caseId}/assign`,
      { staffId }
    );
    return response.data;
  },

  /**
   * Reassign case
   */
  async reassignCase(caseId: string, fromStaffId: string, toStaffId: string): Promise<BackofficeCase> {
    const response = await api.post<BackofficeCase>(
      `/api/backoffice/cases/${caseId}/reassign`,
      { fromStaffId, toStaffId }
    );
    return response.data;
  },

  /**
   * Add note to case
   */
  async addNote(caseId: string, note: string): Promise<BackofficeCase> {
    const response = await api.post<BackofficeCase>(
      `/api/backoffice/cases/${caseId}/notes`,
      { note }
    );
    return response.data;
  },

  /**
   * Block case
   */
  async blockCase(caseId: string, reason: string): Promise<BackofficeCase> {
    const response = await api.post<BackofficeCase>(
      `/api/backoffice/cases/${caseId}/block`,
      { reason }
    );
    return response.data;
  },

  /**
   * Unblock case
   */
  async unblockCase(caseId: string): Promise<BackofficeCase> {
    const response = await api.post<BackofficeCase>(
      `/api/backoffice/cases/${caseId}/unblock`
    );
    return response.data;
  },

  /**
   * Escalate case
   */
  async escalateCase(caseId: string, reason: string): Promise<BackofficeCase> {
    const response = await api.post<BackofficeCase>(
      `/api/backoffice/cases/${caseId}/escalate`,
      { reason }
    );
    return response.data;
  },

  /**
   * Make decision on case
   */
  async makeCaseDecision(caseId: string, decision: Partial<CaseDecision>): Promise<CaseDecision> {
    const response = await api.post<CaseDecision>(
      `/api/backoffice/cases/${caseId}/decision`,
      decision
    );
    return response.data;
  },

  /**
   * Get work queue items
   */
  async getWorkQueue(queueType?: string, page = 0, size = 20): Promise<PaginatedResponse<WorkQueueItem>> {
    const params = new URLSearchParams();
    if (queueType) params.append('queueType', queueType);
    params.append('page', page.toString());
    params.append('size', size.toString());

    const response = await api.get<PaginatedResponse<WorkQueueItem>>(
      `/api/backoffice/work-queue?${params.toString()}`
    );
    return response.data;
  },

  /**
   * Claim work queue item
   */
  async claimWorkQueueItem(itemId: string): Promise<WorkQueueItem> {
    const response = await api.post<WorkQueueItem>(
      `/api/backoffice/work-queue/${itemId}/claim`
    );
    return response.data;
  },
};
