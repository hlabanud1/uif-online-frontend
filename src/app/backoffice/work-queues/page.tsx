'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { caseService } from '@/services/case.service';
import BackofficeLayout from '@/components/layout/BackofficeLayout';
import { CaseSearchFilters, CaseStatus, CasePriority } from '@/types';
import { formatDate, enumToText } from '@/lib/utils/format';
import Link from 'next/link';
import { MagnifyingGlassIcon, FunnelIcon } from '@heroicons/react/24/outline';

export default function WorkQueuesPage() {
  const [filters, setFilters] = useState<CaseSearchFilters>({
    page: 0,
    size: 20,
  });
  const [showFilters, setShowFilters] = useState(false);

  const { data, isLoading, refetch } = useQuery({
    queryKey: ['work-queue', filters],
    queryFn: () => caseService.getCases(filters),
  });

  const getPriorityBadge = (priority: CasePriority) => {
    switch (priority) {
      case CasePriority.URGENT:
        return 'badge badge-danger';
      case CasePriority.HIGH:
        return 'badge badge-warning';
      case CasePriority.MEDIUM:
        return 'badge badge-info';
      default:
        return 'badge badge-default';
    }
  };

  const getStatusBadge = (status: CaseStatus) => {
    switch (status) {
      case CaseStatus.APPROVED:
      case CaseStatus.VERIFIED:
        return 'badge badge-success';
      case CaseStatus.REJECTED:
        return 'badge badge-danger';
      case CaseStatus.IN_PROGRESS:
        return 'badge badge-info';
      case CaseStatus.REQUIRES_INFO:
        return 'badge badge-warning';
      default:
        return 'badge badge-default';
    }
  };

  return (
    <BackofficeLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Work Queues</h1>
            <p className="mt-1 text-sm text-gray-600">Manage and process cases in your queue</p>
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="btn btn-secondary flex items-center"
          >
            <FunnelIcon className="mr-2 h-4 w-4" />
            {showFilters ? 'Hide Filters' : 'Show Filters'}
          </button>
        </div>

        {/* Filters */}
        {showFilters && (
          <div className="card p-6">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:grid-cols-4">
              <div>
                <label className="label">Case Number</label>
                <input
                  type="text"
                  className="input"
                  placeholder="Search by case number"
                  value={filters.caseNumber || ''}
                  onChange={(e) => setFilters({ ...filters, caseNumber: e.target.value })}
                />
              </div>
              <div>
                <label className="label">Status</label>
                <select
                  className="input"
                  value={filters.status || ''}
                  onChange={(e) => setFilters({ ...filters, status: e.target.value as CaseStatus })}
                >
                  <option value="">All Statuses</option>
                  {Object.values(CaseStatus).map((status) => (
                    <option key={status} value={status}>
                      {enumToText(status)}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="label">Priority</label>
                <select
                  className="input"
                  value={filters.priority || ''}
                  onChange={(e) =>
                    setFilters({ ...filters, priority: e.target.value as CasePriority })
                  }
                >
                  <option value="">All Priorities</option>
                  {Object.values(CasePriority).map((priority) => (
                    <option key={priority} value={priority}>
                      {enumToText(priority)}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="label">Employer Name</label>
                <input
                  type="text"
                  className="input"
                  placeholder="Search by employer"
                  value={filters.employerName || ''}
                  onChange={(e) => setFilters({ ...filters, employerName: e.target.value })}
                />
              </div>
            </div>
            <div className="mt-4 flex justify-end space-x-2">
              <button
                onClick={() => {
                  setFilters({ page: 0, size: 20 });
                  refetch();
                }}
                className="btn btn-secondary"
              >
                Clear
              </button>
              <button onClick={() => refetch()} className="btn btn-primary">
                <MagnifyingGlassIcon className="mr-2 h-4 w-4" />
                Search
              </button>
            </div>
          </div>
        )}

        {/* Table */}
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="table">
              <thead>
                <tr>
                  <th>Case ID</th>
                  <th>Type</th>
                  <th>Employer Name</th>
                  <th>Status</th>
                  <th>Priority</th>
                  <th>Assigned To</th>
                  <th>Claim Linked</th>
                  <th>Created Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {isLoading ? (
                  <tr>
                    <td colSpan={9} className="text-center">
                      <div className="flex items-center justify-center py-8">
                        <div className="spinner"></div>
                        <span className="ml-3 text-gray-600">Loading cases...</span>
                      </div>
                    </td>
                  </tr>
                ) : data?.content.length === 0 ? (
                  <tr>
                    <td colSpan={9} className="text-center py-8 text-gray-500">
                      No cases found
                    </td>
                  </tr>
                ) : (
                  data?.content.map((caseItem) => (
                    <tr key={caseItem.id} className="hover:bg-gray-50">
                      <td className="font-medium">{caseItem.caseNumber}</td>
                      <td>{enumToText(caseItem.type)}</td>
                      <td>{caseItem.employerName || '-'}</td>
                      <td>
                        <span className={getStatusBadge(caseItem.status)}>
                          {enumToText(caseItem.status)}
                        </span>
                      </td>
                      <td>
                        <span className={getPriorityBadge(caseItem.priority)}>
                          {enumToText(caseItem.priority)}
                        </span>
                      </td>
                      <td>{caseItem.assignedToName || 'Unassigned'}</td>
                      <td>
                        {caseItem.claimLinked ? (
                          <span className="badge badge-success">Yes</span>
                        ) : (
                          <span className="badge badge-default">No</span>
                        )}
                      </td>
                      <td>{formatDate(caseItem.createdDate)}</td>
                      <td>
                        <Link
                          href={`/backoffice/verification/${caseItem.id}`}
                          className="text-secondary hover:underline"
                        >
                          View
                        </Link>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {data && data.totalPages > 1 && (
            <div className="flex items-center justify-between border-t border-gray-200 px-6 py-4">
              <div className="text-sm text-gray-700">
                Showing {data.number * data.size + 1} to{' '}
                {Math.min((data.number + 1) * data.size, data.totalElements)} of{' '}
                {data.totalElements} results
              </div>
              <div className="flex space-x-2">
                <button
                  onClick={() => setFilters({ ...filters, page: (filters.page || 0) - 1 })}
                  disabled={data.first}
                  className="btn btn-secondary disabled:opacity-50"
                >
                  Previous
                </button>
                <button
                  onClick={() => setFilters({ ...filters, page: (filters.page || 0) + 1 })}
                  disabled={data.last}
                  className="btn btn-secondary disabled:opacity-50"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </BackofficeLayout>
  );
}
