'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Send } from 'lucide-react';

export default function CommunicationsPage() {
  const router = useRouter();
  const [channel, setChannel] = useState('email');
  const [template, setTemplate] = useState('');
  const [message, setMessage] = useState('');

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-primary shadow">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-4">
            <button onClick={() => router.push('/dashboard')} className="text-white hover:text-gray-200">
              <ArrowLeft className="h-6 w-6" />
            </button>
            <h1 className="text-2xl font-bold text-white">Communications</h1>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow">
          <h2 className="mb-6 text-xl font-bold text-gray-900">Send System Message</h2>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Communication Channel</label>
              <div className="mt-2 flex space-x-4">
                <label className="flex items-center">
                  <input
                    type="radio"
                    value="email"
                    checked={channel === 'email'}
                    onChange={(e) => setChannel(e.target.value)}
                    className="mr-2"
                  />
                  Email
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    value="sms"
                    checked={channel === 'sms'}
                    onChange={(e) => setChannel(e.target.value)}
                    className="mr-2"
                  />
                  SMS
                </label>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Message Template</label>
              <select
                value={template}
                onChange={(e) => setTemplate(e.target.value)}
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2"
              >
                <option value="">Select a template...</option>
                <option value="verification">Verification Required</option>
                <option value="approved">Application Approved</option>
                <option value="rejected">Application Rejected</option>
                <option value="info-request">Information Request</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Message</label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={6}
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2"
                placeholder="Type your message here..."
              />
            </div>

            <div className="rounded-lg bg-blue-50 p-4">
              <h3 className="text-sm font-semibold text-blue-900">Message History</h3>
              <div className="mt-2 space-y-2">
                <div className="text-sm text-gray-600">
                  <strong>2026-04-14:</strong> Verification Required (Email)
                </div>
                <div className="text-sm text-gray-600">
                  <strong>2026-04-12:</strong> Application Approved (Email)
                </div>
              </div>
            </div>

            <button className="flex w-full items-center justify-center rounded-md bg-blue-500 px-4 py-2 text-white transition-colors hover:bg-blue-600">
              <Send className="mr-2 h-5 w-5" />
              Send Message
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
