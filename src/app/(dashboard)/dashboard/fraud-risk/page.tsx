'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, AlertTriangle } from 'lucide-react';

export default function FraudRiskPage() {
  const router = useRouter();
  const [riskLevel, setRiskLevel] = useState('medium');
  const [notes, setNotes] = useState('');

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-primary shadow">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-4">
            <button onClick={() => router.push('/dashboard')} className="text-white hover:text-gray-200">
              <ArrowLeft className="h-6 w-6" />
            </button>
            <h1 className="text-2xl font-bold text-white">Fraud & Risk Management</h1>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow">
          <div className="mb-6 flex items-center space-x-3">
            <AlertTriangle className="h-8 w-8 text-red-600" />
            <h2 className="text-xl font-bold text-gray-900">Flag Suspicious Case</h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Risk Rating</label>
              <select
                value={riskLevel}
                onChange={(e) => setRiskLevel(e.target.value)}
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2"
              >
                <option value="low">Low Risk</option>
                <option value="medium">Medium Risk</option>
                <option value="high">High Risk</option>
                <option value="critical">Critical - Suspected Fraud</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Risk Notes</label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={4}
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2"
                placeholder="Describe suspicious activity or risk factors..."
              />
            </div>

            <div className="flex space-x-4">
              <button className="flex-1 rounded-md bg-red-500 px-4 py-2 text-white transition-colors hover:bg-red-600">
                Flag for Review
              </button>
              <button className="flex-1 rounded-md bg-orange-500 px-4 py-2 text-white transition-colors hover:bg-orange-600">
                Freeze Account
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
