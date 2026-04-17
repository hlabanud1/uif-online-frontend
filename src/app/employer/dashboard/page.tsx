'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  Building2,
  FileText,
  Users,
  Calendar,
  DollarSign,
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

export default function EmployerDashboardPage() {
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
      description: 'View your business summary and recent activity',
      icon: <LayoutDashboard className="h-8 w-8" />,
      href: '/employer/overview',
      color: 'bg-blue-500',
    },
    {
      title: 'Company Profile',
      description: 'Manage your company information',
      icon: <Building2 className="h-8 w-8" />,
      href: '/employer/profile',
      color: 'bg-green-500',
    },
    {
      title: 'Employee Management',
      description: 'Add, update, or remove employees',
      icon: <Users className="h-8 w-8" />,
      href: '/employer/employees',
      color: 'bg-purple-500',
    },
    {
      title: 'Monthly Declarations',
      description: 'Submit EDEC files and view history',
      icon: <FileText className="h-8 w-8" />,
      href: '/employer/declarations',
      color: 'bg-yellow-500',
    },
    {
      title: 'Payment History',
      description: 'View contributions and payment records',
      icon: <DollarSign className="h-8 w-8" />,
      href: '/employer/payments',
      color: 'bg-teal-500',
    },
    {
      title: 'Documents',
      description: 'Upload and manage supporting documents',
      icon: <FileText className="h-8 w-8" />,
      href: '/employer/documents',
      color: 'bg-indigo-500',
    },
    {
      title: 'Reports',
      description: 'Generate compliance and contribution reports',
      icon: <Calendar className="h-8 w-8" />,
      href: '/employer/reports',
      color: 'bg-pink-500',
    },
    {
      title: 'Settings',
      description: 'Manage account preferences and security',
      icon: <Settings className="h-8 w-8" />,
      href: '/employer/settings',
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
            <Building2 className="h-8 w-8 text-white" />
            <h1 className="text-2xl font-bold text-white">UIF Employer Portal</h1>
          </div>
          <div className="flex items-center space-x-4">
            <button className="relative rounded-full bg-white/10 p-2 text-white hover:bg-white/20 transition-colors">
              <Bell className="h-5 w-5" />
              <span className="absolute top-0 right-0 h-2 w-2 rounded-full bg-yellow-400"></span>
            </button>
            <div className="hidden md:block text-right">
              <p className="text-sm font-medium text-white">
                {userInfo?.fullName || 'Employer User'}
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
            Welcome back, {userInfo?.fullName?.split(' ')[0] || 'Employer'}!
          </h2>
          <p className="mt-2 text-gray-600">
            Manage your UIF contributions, employees, and compliance requirements all in one place.
          </p>
        </div>

        {/* Quick Actions Banner */}
        <div className="mb-8 rounded-lg bg-blue-50 border border-blue-200 p-6">
          <h3 className="text-lg font-semibold text-blue-900 mb-2">Important Notice</h3>
          <p className="text-sm text-blue-800">
            Your monthly EDEC declaration is due in 5 days. Don't forget to submit your employee contributions before the deadline.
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
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-4">
          <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
            <div className="text-sm font-medium text-gray-500">Active Employees</div>
            <div className="mt-2 text-3xl font-bold text-gray-900">42</div>
            <div className="mt-2 text-sm text-green-600">+3 this month</div>
          </div>
          <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
            <div className="text-sm font-medium text-gray-500">Monthly Contribution</div>
            <div className="mt-2 text-3xl font-bold text-gray-900">R12,450</div>
            <div className="mt-2 text-sm text-gray-600">Current period</div>
          </div>
          <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
            <div className="text-sm font-medium text-gray-500">Compliance Status</div>
            <div className="mt-2 text-3xl font-bold text-green-600">✓</div>
            <div className="mt-2 text-sm text-gray-600">Up to date</div>
          </div>
          <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
            <div className="text-sm font-medium text-gray-500">Pending Actions</div>
            <div className="mt-2 text-3xl font-bold text-yellow-600">2</div>
            <div className="mt-2 text-sm text-gray-600">Require attention</div>
          </div>
        </div>
      </main>
    </div>
  );
}
