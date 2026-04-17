import { api } from '@/lib/api/client';
import type { Document, PaginatedResponse } from '@/types';

export const documentService = {
  /**
   * Get documents for a case
   */
  async getDocumentsByCase(caseId: string, page = 0, size = 20): Promise<PaginatedResponse<Document>> {
    const response = await api.get<PaginatedResponse<Document>>(
      `/api/backoffice/documents?caseId=${caseId}&page=${page}&size=${size}`
    );
    return response.data;
  },

  /**
   * Get document by ID
   */
  async getDocumentById(documentId: string): Promise<Document> {
    const response = await api.get<Document>(`/api/backoffice/documents/${documentId}`);
    return response.data;
  },

  /**
   * Upload document
   */
  async uploadDocument(
    file: File,
    documentType: string,
    caseId?: string,
    onProgress?: (progress: number) => void
  ): Promise<Document> {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('documentType', documentType);
    if (caseId) formData.append('caseId', caseId);

    const response = await api.post<Document>('/api/backoffice/documents/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      onUploadProgress: (progressEvent) => {
        if (onProgress && progressEvent.total) {
          const progress = Math.round((progressEvent.loaded * 100) / progressEvent.total);
          onProgress(progress);
        }
      },
    });

    return response.data;
  },

  /**
   * Download document
   */
  async downloadDocument(documentId: string, fileName: string): Promise<void> {
    await api.download(`/api/backoffice/documents/${documentId}/download`, fileName);
  },

  /**
   * Update document verification status
   */
  async updateVerificationStatus(
    documentId: string,
    status: string,
    notes?: string
  ): Promise<Document> {
    const response = await api.patch<Document>(
      `/api/backoffice/documents/${documentId}/verification`,
      { status, notes }
    );
    return response.data;
  },

  /**
   * Delete document
   */
  async deleteDocument(documentId: string): Promise<void> {
    await api.delete(`/api/backoffice/documents/${documentId}`);
  },
};
