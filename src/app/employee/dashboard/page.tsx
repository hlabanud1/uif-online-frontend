'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  User,
  FileText,
  CreditCard,
  Calendar,
  AlertCircle,
  Settings,
  LogOut,
  Bell,
} from 'lucide-react';

interface DashboardCard {
  title: string;
  description: string;
  icon: React.ReactNode;
  href: string;
  color: string;
}

interface UserInfo {
  fullName?: string;
  email?: string;
  portalType?: string;
}

export default function EmployeeDashboardPage() {
  const router = useRouter();
  const [userInfo, setUserInfo] = useState<UserInfo | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check authentication
    const accessToken = sessionStorage.getItem('accessToken');
    const userInfoStr = sessionStorage.getItem('userInfo');

    if (!accessToken) {
      router.push('/login');
      return;
    }

    if (userInfoStr) {
      try {
        setUserInfo(JSON.parse(userInfoStr));
      } catch (error) {
        console.error('Failed to parse user info:', error);
      }
    }

    setLoading(false);
  }, [router]);

  const menuItems: DashboardCard[] = [
    {
      title: 'Overview',
      description: 'View your benefit summary and recent activity',
      icon: <LayoutDashboard className="h-8 w-8" />,
      href: '/employee/overview',
      color: 'bg-blue-500',
    },
    {
      title: 'My Profile',
      description: 'Update your personal information',
      icon: <User className="h-8 w-8" />,
      href: '/employee/profile',
      color: 'bg-green-500',
    },
    {
      title: 'Claim Benefits',
      description: 'Apply for unemployment benefits',
      icon: <FileText className="h-8 w-8" />,
      href: '/employee/claims',
      color: 'bg-purple-500',
    },
    {
      title: 'Contribution History',
      description: 'View your UIF contribution records',
      icon: <CreditCard className="h-8 w-8" />,
      href: '/employee/contributions',
      color: 'bg-yellow-500',
    },
    {
      title: 'Employment History',
      description: 'View your registered employment periods',
      icon: <Calendar className="h-8 w-8" />,
      href: '/employee/employment',
      color: 'bg-teal-500',
    },
    {
      title: 'My Documents',
      description: 'Upload and manage supporting documents',
      icon: <FileText className="h-8 w-8" />,
      href: '/employee/documents',
      color: 'bg-indigo-500',
    },
    {
      title: 'Support',
      description: 'Get help and submit queries',
      icon: <AlertCircle className="h-8 w-8" />,
      href: '/employee/support',
      color: 'bg-pink-500',
    },
    {
      title: 'Settings',
      description: 'Manage account preferences and security',
      icon: <Settings className="h-8 w-8" />,
      href: '/employee/settings',
      color: 'bg-gray-500',
    },
  ];

  const handleLogout = () => {
    sessionStorage.removeItem('accessToken');
    sessionStorage.removeItem('refreshToken');
    sessionStorage.removeItem('userInfo');
    router.push('/login');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#C83232] mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-[#C83232] shadow">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-4">
            <User className="h-8 w-8 text-white" />
            <h1 className="text-2xl font-bold text-white">UIF Employee Portal</h1>
          </div>
          <div className="flex items-center space-x-4">
            <button className="relative rounded-full bg-white/10 p-2 text-white hover:bg-white/20 transition-colors">
              <Bell className="h-5 w-5" />
            </button>
            <div className="hidden md:block text-right">
              <p className="text-sm font-medium text-white">
                {userInfo?.fullName || 'Employee User'}
              </p>
              <p className="text-xs text-white/80">{userInfo?.email || ''}</p>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center space-x-2 rounded-md bg-white px-4 py-2 text-sm font-medium text-[#C83232] transition-colors hover:bg-gray-100"
            >
              <LogOut className="h-4 w-4" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900">
            Welcome back, {userInfo?.fullName?.split(' ')[0] || 'Employee'}!
          </h2>
          <p className="mt-2 text-gray-600">
            Access your UIF benefits, view contribution history, and manage your profile.
          </p>
        </div>

        {/* Info Banner */}
        <div className="mb-8 rounded-lg bg-green-50 border border-green-200 p-6">
          <h3 className="text-lg font-semibold text-green-900 mb-2">✓ Your account is active</h3>
          <p className="text-sm text-green-800">
            You are currently employed and contributing to the UIF. Your contributions are up to date.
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
            <div className="text-sm font-medium text-gray-500">Employment Status</div>
            <div className="mt-2 text-3xl font-bold text-green-600">Active</div>
            <div className="mt-2 text-sm text-gray-600">Currently employed</div>
          </div>
          <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
            <div className="text-sm font-medium text-gray-500">Total Contributions</div>
            <div className="mt-2 text-3xl font-bold text-gray-900">R8,450</div>
            <div className="mt-2 text-sm text-gray-600">Accumulated to date</div>
          </div>
          <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
            <div className="text-sm font-medium text-gray-500">Active Claims</div>
            <div className="mt-2 text-3xl font-bold text-gray-900">0</div>
            <div className="mt-2 text-sm text-gray-600">No active claims</div>
          </div>
        </div>

        {/* Help Section */}
        <div className="mt-12 rounded-lg bg-blue-50 border border-blue-200 p-6">
          <h3 className="text-lg font-semibold text-blue-900 mb-2">Need Help?</h3>
          <p className="text-sm text-blue-800 mb-4">
            If you have questions about your benefits or need assistance, our support team is here to help.
          </p>
          <button
            onClick={() => router.push('/employee/support')}
            className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors text-sm font-medium"
          >
            Contact Support
          </button>
        </div>
      </main>
    </div>
  );
}
