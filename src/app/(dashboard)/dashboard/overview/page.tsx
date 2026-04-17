'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, TrendingUp, Clock, AlertCircle } from 'lucide-react';

export default function OverviewPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-primary shadow">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => router.push('/dashboard')}
              className="text-white hover:text-gray-200"
            >
              <ArrowLeft className="h-6 w-6" />
            </button>
            <h1 className="text-2xl font-bold text-white">Dashboard Overview</h1>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900">Work Queue Overview</h2>
          <p className="mt-2 text-gray-600">
            Monitor SLA compliance and high-risk employer registrations
          </p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Total Cases</p>
                <p className="mt-2 text-3xl font-bold text-gray-900">156</p>
              </div>
              <TrendingUp className="h-12 w-12 text-blue-500" />
            </div>
          </div>

          <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Within SLA</p>
                <p className="mt-2 text-3xl font-bold text-green-600">142</p>
                <p className="mt-1 text-sm text-gray-500">91% compliance</p>
              </div>
              <Clock className="h-12 w-12 text-green-500" />
            </div>
          </div>

          <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Breached SLA</p>
                <p className="mt-2 text-3xl font-bold text-red-600">14</p>
                <p className="mt-1 text-sm text-gray-500">9% overdue</p>
              </div>
              <AlertCircle className="h-12 w-12 text-red-500" />
            </div>
          </div>

          <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">High Risk</p>
                <p className="mt-2 text-3xl font-bold text-orange-600">8</p>
                <p className="mt-1 text-sm text-gray-500">Flagged employers</p>
              </div>
              <AlertCircle className="h-12 w-12 text-orange-500" />
            </div>
          </div>
        </div>

        {/* Work Queue Links */}
        <div className="mt-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900">Quick Actions</h3>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <button
              onClick={() => router.push('/dashboard/work-queues')}
              className="rounded-md bg-blue-500 px-4 py-3 text-white transition-colors hover:bg-blue-600"
            >
              View My Queue
            </button>
            <button
              onClick={() => router.push('/dashboard/fraud-risk')}
              className="rounded-md bg-red-500 px-4 py-3 text-white transition-colors hover:bg-red-600"
            >
              High Risk Cases
            </button>
            <button
              onClick={() => router.push('/dashboard/reports')}
              className="rounded-md bg-green-500 px-4 py-3 text-white transition-colors hover:bg-green-600"
            >
              Generate Report
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
