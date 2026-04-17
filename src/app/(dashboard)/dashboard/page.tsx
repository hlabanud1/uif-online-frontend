'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  ListTodo,
  Building2,
  FileText,
  CheckCircle2,
  ThumbsUp,
  FileBarChart,
  AlertTriangle,
  MessageSquare,
  Users,
  LogOut,
} from 'lucide-react';

interface DashboardCard {
  title: string;
  description: string;
  icon: React.ReactNode;
  href: string;
  color: string;
}

export default function DashboardPage() {
  const router = useRouter();

  const menuItems: DashboardCard[] = [
    {
      title: 'Dashboard',
      description: 'Overview of work queues, SLA, high-risk employers',
      icon: <LayoutDashboard className="h-8 w-8" />,
      href: '/dashboard/overview',
      color: 'bg-blue-500',
    },
    {
      title: 'Work Queues',
      description: 'Manage assigned cases',
      icon: <ListTodo className="h-8 w-8" />,
      href: '/dashboard/work-queues',
      color: 'bg-purple-500',
    },
    {
      title: 'Employer Details',
      description: 'View and validate employer info',
      icon: <Building2 className="h-8 w-8" />,
      href: '/dashboard/employer-details',
      color: 'bg-green-500',
    },
    {
      title: 'Document Upload/Viewer',
      description: 'View uploaded supporting documents',
      icon: <FileText className="h-8 w-8" />,
      href: '/dashboard/documents',
      color: 'bg-yellow-500',
    },
    {
      title: 'Verification Actions',
      description: 'Update verification statuses',
      icon: <CheckCircle2 className="h-8 w-8" />,
      href: '/dashboard/verification',
      color: 'bg-teal-500',
    },
    {
      title: 'Approval/Escalation',
      description: 'Route application for approval or escalation',
      icon: <ThumbsUp className="h-8 w-8" />,
      href: '/dashboard/approval',
      color: 'bg-indigo-500',
    },
    {
      title: 'Reports',
      description: 'Generate operational reports',
      icon: <FileBarChart className="h-8 w-8" />,
      href: '/dashboard/reports',
      color: 'bg-pink-500',
    },
    {
      title: 'Fraud & Risk',
      description: 'Flag suspicious cases',
      icon: <AlertTriangle className="h-8 w-8" />,
      href: '/dashboard/fraud-risk',
      color: 'bg-red-500',
    },
    {
      title: 'Communications',
      description: 'Send system messages to employer',
      icon: <MessageSquare className="h-8 w-8" />,
      href: '/dashboard/communications',
      color: 'bg-cyan-500',
    },
    {
      title: 'User Management',
      description: 'Manage staff profiles & roles',
      icon: <Users className="h-8 w-8" />,
      href: '/dashboard/user-management',
      color: 'bg-orange-500',
    },
  ];

  const handleLogout = () => {
    // Clear session/tokens
    localStorage.removeItem('authToken');
    router.push('/auth/login');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-primary shadow">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-4">
            <h1 className="text-2xl font-bold text-white">UIF Backoffice Portal</h1>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center space-x-2 rounded-md bg-white px-4 py-2 text-sm font-medium text-primary transition-colors hover:bg-gray-100"
          >
            <LogOut className="h-4 w-4" />
            <span>Logout</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900">Welcome Back!</h2>
          <p className="mt-2 text-gray-600">
            Select a module below to begin managing UIF employer registrations and claims.
          </p>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {menuItems.map((item) => (
            <button
              key={item.title}
              onClick={() => router.push(item.href)}
              className="flex flex-col items-start rounded-lg border border-gray-200 bg-white p-6 text-left shadow-sm transition-all hover:shadow-lg hover:scale-105"
            >
              <div className={`mb-4 rounded-lg ${item.color} p-3 text-white`}>
                {item.icon}
              </div>
              <h3 className="mb-2 text-lg font-semibold text-gray-900">{item.title}</h3>
              <p className="text-sm text-gray-600">{item.description}</p>
            </button>
          ))}
        </div>

        {/* Quick Stats Section */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
          <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
            <div className="text-sm font-medium text-gray-500">Pending Cases</div>
            <div className="mt-2 text-3xl font-bold text-gray-900">24</div>
            <div className="mt-2 text-sm text-gray-600">Awaiting your action</div>
          </div>
          <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
            <div className="text-sm font-medium text-gray-500">Completed Today</div>
            <div className="mt-2 text-3xl font-bold text-green-600">12</div>
            <div className="mt-2 text-sm text-gray-600">Cases processed</div>
          </div>
          <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
            <div className="text-sm font-medium text-gray-500">High Priority</div>
            <div className="mt-2 text-3xl font-bold text-red-600">3</div>
            <div className="mt-2 text-sm text-gray-600">Require immediate attention</div>
          </div>
        </div>
      </main>
    </div>
  );
}
