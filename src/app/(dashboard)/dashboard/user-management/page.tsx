'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, UserPlus, Edit, ToggleLeft, ToggleRight } from 'lucide-react';

export default function UserManagementPage() {
  const router = useRouter();

  const staff = [
    { id: 1, employeeNumber: 'UIF001', name: 'John Doe', role: 'Admin', status: 'Active' },
    { id: 2, employeeNumber: 'UIF002', name: 'Jane Smith', role: 'Verifier', status: 'Active' },
    { id: 3, employeeNumber: 'UIF003', name: 'Bob Johnson', role: 'Clerk', status: 'Inactive' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-primary shadow">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-4">
            <button onClick={() => router.push('/dashboard')} className="text-white hover:text-gray-200">
              <ArrowLeft className="h-6 w-6" />
            </button>
            <h1 className="text-2xl font-bold text-white">User Management</h1>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6">
          <button className="flex items-center rounded-md bg-primary px-4 py-2 text-white transition-colors hover:bg-primary/90">
            <UserPlus className="mr-2 h-5 w-5" />
            Create New Staff Member
          </button>
        </div>

        <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                  Employee Number
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                  Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                  Role
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              {staff.map((member) => (
                <tr key={member.id} className="hover:bg-gray-50">
                  <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-gray-900">
                    {member.employeeNumber}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-900">{member.name}</td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-900">{member.role}</td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm">
                    <span
                      className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold ${
                        member.status === 'Active'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {member.status}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm">
                    <div className="flex space-x-3">
                      <button className="text-blue-600 hover:text-blue-900">
                        <Edit className="h-5 w-5" />
                      </button>
                      <button className="text-gray-600 hover:text-gray-900">
                        {member.status === 'Active' ? (
                          <ToggleRight className="h-5 w-5" />
                        ) : (
                          <ToggleLeft className="h-5 w-5" />
                        )}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
