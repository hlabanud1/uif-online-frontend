'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Building2, MapPin, Phone, Mail } from 'lucide-react';

export default function EmployerDetailsPage() {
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
            <h1 className="text-2xl font-bold text-white">Employer Details</h1>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow">
          <div className="mb-6 flex items-center space-x-4">
            <div className="rounded-lg bg-blue-100 p-3">
              <Building2 className="h-8 w-8 text-blue-600" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">ABC Manufacturing (Pty) Ltd</h2>
              <p className="text-gray-600">Registration Number: 2019/123456/07</p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              <h3 className="mb-4 text-lg font-semibold text-gray-900">Company Information</h3>
              <div className="space-y-3">
                <div className="flex items-start">
                  <Building2 className="mr-3 h-5 w-5 text-gray-400" />
                  <div>
                    <p className="text-sm font-medium text-gray-500">Employer Type</p>
                    <p className="text-sm text-gray-900">Private Company</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <MapPin className="mr-3 h-5 w-5 text-gray-400" />
                  <div>
                    <p className="text-sm font-medium text-gray-500">Physical Address</p>
                    <p className="text-sm text-gray-900">
                      123 Main Street, Johannesburg, Gauteng, 2000
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Phone className="mr-3 h-5 w-5 text-gray-400" />
                  <div>
                    <p className="text-sm font-medium text-gray-500">Contact Number</p>
                    <p className="text-sm text-gray-900">+27 11 123 4567</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Mail className="mr-3 h-5 w-5 text-gray-400" />
                  <div>
                    <p className="text-sm font-medium text-gray-500">Email Address</p>
                    <p className="text-sm text-gray-900">info@abcmanufacturing.co.za</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="mb-4 text-lg font-semibold text-gray-900">Employment Details</h3>
              <div className="space-y-3">
                <div>
                  <p className="text-sm font-medium text-gray-500">Employee Count</p>
                  <p className="text-sm text-gray-900">45 employees</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Industry</p>
                  <p className="text-sm text-gray-900">Manufacturing - Metal Products</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Registration Status</p>
                  <span className="inline-flex rounded-full bg-yellow-100 px-2 py-1 text-xs font-semibold text-yellow-800">
                    Pending Verification
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 flex space-x-4">
            <button
              onClick={() => router.push('/dashboard/documents')}
              className="rounded-md bg-blue-500 px-4 py-2 text-white transition-colors hover:bg-blue-600"
            >
              View Documents
            </button>
            <button
              onClick={() => router.push('/dashboard/verification')}
              className="rounded-md bg-green-500 px-4 py-2 text-white transition-colors hover:bg-green-600"
            >
              Verify Details
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
