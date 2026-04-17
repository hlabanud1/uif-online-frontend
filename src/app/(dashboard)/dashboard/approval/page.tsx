'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ThumbsUp, ThumbsDown, ArrowUpCircle } from 'lucide-react';

export default function ApprovalPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-primary shadow">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-4">
            <button onClick={() => router.push('/dashboard')} className="text-white hover:text-gray-200">
              <ArrowLeft className="h-6 w-6" />
            </button>
            <h1 className="text-2xl font-bold text-white">Approval / Escalation</h1>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow">
          <h2 className="mb-6 text-xl font-bold text-gray-900">Application Decision</h2>

          <div className="mb-6 rounded-lg bg-gray-50 p-4">
            <h3 className="font-semibold text-gray-900">Case Summary</h3>
            <p className="mt-2 text-sm text-gray-600">
              Employer: ABC Manufacturing (Pty) Ltd<br />
              Application Type: New Employer Registration<br />
              Documents: All verified<br />
              Risk Level: Low
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <button className="flex flex-col items-center rounded-lg border-2 border-green-500 bg-green-50 p-4 transition-colors hover:bg-green-100">
              <ThumbsUp className="h-8 w-8 text-green-600" />
              <span className="mt-2 font-semibold text-green-900">Approve</span>
            </button>

            <button className="flex flex-col items-center rounded-lg border-2 border-red-500 bg-red-50 p-4 transition-colors hover:bg-red-100">
              <ThumbsDown className="h-8 w-8 text-red-600" />
              <span className="mt-2 font-semibold text-red-900">Reject</span>
            </button>

            <button className="flex flex-col items-center rounded-lg border-2 border-orange-500 bg-orange-50 p-4 transition-colors hover:bg-orange-100">
              <ArrowUpCircle className="h-8 w-8 text-orange-600" />
              <span className="mt-2 font-semibold text-orange-900">Escalate to Supervisor</span>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
