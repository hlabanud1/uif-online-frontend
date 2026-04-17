'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { dashboardService } from '@/services/dashboard.service';
import BackofficeLayout from '@/components/layout/BackofficeLayout';
import {
  ChartBarIcon,
  ClockIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  QueueListIcon,
  UserGroupIcon,
} from '@heroicons/react/24/outline';
import { formatNumber, formatRelativeTime } from '@/lib/utils/format';
import Link from 'next/link';

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  // Redirect to login if not authenticated
  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/login');
    }
  }, [status, router]);

  // Only fetch data if authenticated
  const { data: metrics, isLoading } = useQuery({
    queryKey: ['dashboard-metrics'],
    queryFn: () => dashboardService.getDashboardMetrics(),
    enabled: status === 'authenticated', // Only run query when authenticated
  });

  const { data: recentActivity } = useQuery({
    queryKey: ['recent-activity'],
    queryFn: () => dashboardService.getRecentActivity(10),
    enabled: status === 'authenticated', // Only run query when authenticated
  });

  // Show loading while checking authentication
  if (status === 'loading' || !session) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="spinner"></div>
        <span className="ml-3 text-gray-600">Loading...</span>
      </div>
    );
  }

  if (isLoading) {
    return (
      <BackofficeLayout>
        <div className="flex h-full items-center justify-center">
          <div className="spinner"></div>
          <span className="ml-3 text-gray-600">Loading dashboard...</span>
        </div>
      </BackofficeLayout>
    );
  }

  const kpiCards = [
    {
      name: 'Total Cases',
      value: metrics?.totalCases || 0,
      icon: QueueListIcon,
      color: 'bg-blue-500',
      href: '/backoffice/work-queues',
    },
    {
      name: 'Pending Cases',
      value: metrics?.pendingCases || 0,
      icon: ClockIcon,
      color: 'bg-yellow-500',
      href: '/backoffice/work-queues?status=PENDING',
    },
    {
      name: 'In Progress',
      value: metrics?.inProgressCases || 0,
      icon: ChartBarIcon,
      color: 'bg-purple-500',
      href: '/backoffice/work-queues?status=IN_PROGRESS',
    },
    {
      name: 'High Priority',
      value: metrics?.highPriorityCases || 0,
      icon: ExclamationTriangleIcon,
      color: 'bg-red-500',
      href: '/backoffice/work-queues?priority=HIGH',
    },
    {
      name: 'Completed Today',
      value: metrics?.completedToday || 0,
      icon: CheckCircleIcon,
      color: 'bg-green-500',
      href: '/backoffice/reports',
    },
    {
      name: 'My Active Cases',
      value: metrics?.myActiveCases || 0,
      icon: UserGroupIcon,
      color: 'bg-indigo-500',
      href: '/backoffice/work-queues?assignedToMe=true',
    },
  ];

  return (
    <BackofficeLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="mt-1 text-sm text-gray-600">
            Welcome back! Here's what's happening in your backoffice today.
          </p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {kpiCards.map((card) => (
            <Link
              key={card.name}
              href={card.href}
              className="card p-6 transition-transform hover:scale-105"
            >
              <div className="flex items-center">
                <div className={`${card.color} rounded-lg p-3`}>
                  <card.icon className="h-6 w-6 text-white" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">{card.name}</p>
                  <p className="text-2xl font-bold text-gray-900">{formatNumber(card.value)}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Cases by Status */}
          <div className="card p-6">
            <h3 className="mb-4 text-lg font-semibold text-gray-900">Cases by Status</h3>
            <div className="space-y-3">
              {metrics?.casesByStatus &&
                Object.entries(metrics.casesByStatus).map(([status, count]) => (
                  <div key={status} className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">{status.replace('_', ' ')}</span>
                    <div className="flex items-center">
                      <div className="mr-3 h-2 w-32 overflow-hidden rounded-full bg-gray-200">
                        <div
                          className="h-full bg-secondary"
                          style={{
                            width: `${((count as number) / (metrics.totalCases || 1)) * 100}%`,
                          }}
                        ></div>
                      </div>
                      <span className="text-sm font-semibold text-gray-900">
                        {formatNumber(count as number)}
                      </span>
                    </div>
                  </div>
                ))}
            </div>
          </div>

          {/* Cases by Type */}
          <div className="card p-6">
            <h3 className="mb-4 text-lg font-semibold text-gray-900">Cases by Type</h3>
            <div className="space-y-3">
              {metrics?.casesByType &&
                Object.entries(metrics.casesByType).map(([type, count]) => (
                  <div key={type} className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">{type.replace('_', ' ')}</span>
                    <div className="flex items-center">
                      <div className="mr-3 h-2 w-32 overflow-hidden rounded-full bg-gray-200">
                        <div
                          className="h-full bg-primary"
                          style={{
                            width: `${((count as number) / (metrics.totalCases || 1)) * 100}%`,
                          }}
                        ></div>
                      </div>
                      <span className="text-sm font-semibold text-gray-900">
                        {formatNumber(count as number)}
                      </span>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>

        {/* Recent Activity & High Risk Alerts */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Recent Activity */}
          <div className="card">
            <div className="border-b border-gray-200 px-6 py-4">
              <h3 className="text-lg font-semibold text-gray-900">Recent Activity</h3>
            </div>
            <div className="divide-y divide-gray-200">
              {recentActivity?.slice(0, 5).map((activity) => (
                <div key={activity.id} className="px-6 py-4 hover:bg-gray-50">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                      <p className="mt-1 text-xs text-gray-500">
                        {activity.caseNumber} - {activity.performedByName}
                      </p>
                    </div>
                    <span className="text-xs text-gray-400">
                      {formatRelativeTime(activity.timestamp)}
                    </span>
                  </div>
                  {activity.details && (
                    <p className="mt-2 text-xs text-gray-600">{activity.details}</p>
                  )}
                </div>
              ))}
            </div>
            <div className="border-t border-gray-200 px-6 py-3">
              <Link href="/backoffice/audit" className="text-sm text-secondary hover:underline">
                View all activity →
              </Link>
            </div>
          </div>

          {/* High Risk Employers */}
          <div className="card">
            <div className="border-b border-gray-200 px-6 py-4">
              <h3 className="text-lg font-semibold text-gray-900">High Risk Alerts</h3>
            </div>
            <div className="divide-y divide-gray-200">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="px-6 py-4 hover:bg-gray-50">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center">
                        <ExclamationTriangleIcon className="mr-2 h-5 w-5 text-red-500" />
                        <p className="text-sm font-medium text-gray-900">Employer Name {i}</p>
                      </div>
                      <p className="mt-1 text-xs text-gray-500">UIF: 123-456-789{i}</p>
                      <span className="mt-1 inline-flex rounded-full bg-red-100 px-2 py-0.5 text-xs font-medium text-red-800">
                        High Risk
                      </span>
                    </div>
                    <Link
                      href={`/backoffice/fraud?employer=${i}`}
                      className="text-xs text-secondary hover:underline"
                    >
                      Review
                    </Link>
                  </div>
                </div>
              ))}
            </div>
            <div className="border-t border-gray-200 px-6 py-3">
              <Link href="/backoffice/fraud" className="text-sm text-secondary hover:underline">
                View all alerts →
              </Link>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="card p-6">
          <h3 className="mb-4 text-lg font-semibold text-gray-900">Quick Actions</h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Link
              href="/backoffice/work-queues"
              className="flex items-center rounded-lg border border-gray-200 p-4 hover:border-secondary hover:shadow-md"
            >
              <QueueListIcon className="mr-3 h-6 w-6 text-secondary" />
              <span className="text-sm font-medium text-gray-900">View Work Queue</span>
            </Link>
            <Link
              href="/backoffice/verification"
              className="flex items-center rounded-lg border border-gray-200 p-4 hover:border-secondary hover:shadow-md"
            >
              <CheckCircleIcon className="mr-3 h-6 w-6 text-secondary" />
              <span className="text-sm font-medium text-gray-900">Verify Documents</span>
            </Link>
            <Link
              href="/backoffice/reports"
              className="flex items-center rounded-lg border border-gray-200 p-4 hover:border-secondary hover:shadow-md"
            >
              <ChartBarIcon className="mr-3 h-6 w-6 text-secondary" />
              <span className="text-sm font-medium text-gray-900">Generate Report</span>
            </Link>
            <Link
              href="/backoffice/users"
              className="flex items-center rounded-lg border border-gray-200 p-4 hover:border-secondary hover:shadow-md"
            >
              <UserGroupIcon className="mr-3 h-6 w-6 text-secondary" />
              <span className="text-sm font-medium text-gray-900">Manage Users</span>
            </Link>
          </div>
        </div>
      </div>
    </BackofficeLayout>
  );
}
