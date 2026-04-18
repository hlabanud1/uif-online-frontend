'use client';

import React, { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import {
  ArrowLeft,
  Building2,
  Bell,
  LogOut,
  Edit,
  Trash2,
  Save,
  X,
  AlertCircle,
  CheckCircle,
  User,
  Mail,
  Phone,
  Briefcase,
  DollarSign,
  Calendar,
} from 'lucide-react';

interface Employee {
  id: string;
  firstName: string;
  lastName: string;
  idNumber: string;
  email: string;
  phoneNumber?: string;
  position?: string;
  salary: number;
  dateJoined: string;
  status: 'ACTIVE' | 'INACTIVE' | 'PENDING';
  employmentType: string;
}

export default function EmployeeDetailPage() {
  const router = useRouter();
  const params = useParams();
  const employeeId = params.id as string;

  const [loading, setLoading] = useState(true);
  const [employee, setEmployee] = useState<Employee | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const [editData, setEditData] = useState<Employee | null>(null);

  useEffect(() => {
    const accessToken = sessionStorage.getItem('accessToken');
    if (!accessToken) {
      router.push('/login');
      return;
    }

    // TODO: Fetch employee details from backend API
    // const response = await fetch(`http://localhost:8055/uif-online/api/v1/employer/employees/${employeeId}`, {
    //   headers: { 'Authorization': `Bearer ${accessToken}` }
    // });

    // Mock data for demonstration
    const mockEmployee: Employee = {
      id: employeeId,
      firstName: 'John',
      lastName: 'Doe',
      idNumber: '8001015009087',
      email: 'john.doe@example.com',
      phoneNumber: '0821234567',
      position: 'Software Developer',
      salary: 25000,
      dateJoined: '2024-01-15',
      status: 'ACTIVE',
      employmentType: 'PERMANENT',
    };

    setEmployee(mockEmployee);
    setEditData(mockEmployee);
    setLoading(false);
  }, [employeeId, router]);

  const handleLogout = () => {
    sessionStorage.removeItem('accessToken');
    sessionStorage.removeItem('refreshToken');
    sessionStorage.removeItem('userInfo');
    router.push('/login');
  };

  const handleEditToggle = () => {
    if (isEditing) {
      setEditData(employee);
      setError(null);
    }
    setIsEditing(!isEditing);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setEditData((prev) => (prev ? { ...prev, [name]: value } : null));
    setError(null);
  };

  const handleSave = async () => {
    if (!editData) return;

    setIsSaving(true);
    setError(null);

    try {
      // TODO: Update employee via API
      // const response = await fetch(`http://localhost:8055/uif-online/api/v1/employer/employees/${employeeId}`, {
      //   method: 'PUT',
      //   headers: {
      //     'Content-Type': 'application/json',
      //     'Authorization': `Bearer ${accessToken}`
      //   },
      //   body: JSON.stringify(editData)
      // });

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      setEmployee(editData);
      setIsEditing(false);
      setSuccess('Employee updated successfully');
      setTimeout(() => setSuccess(null), 3000);
    } catch (err: any) {
      setError(err.message || 'Failed to update employee');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this employee? This action cannot be undone.')) {
      return;
    }

    try {
      // TODO: Delete employee via API
      // await fetch(`http://localhost:8055/uif-online/api/v1/employer/employees/${employeeId}`, {
      //   method: 'DELETE',
      //   headers: { 'Authorization': `Bearer ${accessToken}` }
      // });

      alert('Employee deleted successfully');
      router.push('/employer/employees');
    } catch (err: any) {
      setError(err.message || 'Failed to delete employee');
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ACTIVE':
        return 'bg-green-100 text-green-800';
      case 'INACTIVE':
        return 'bg-gray-100 text-gray-800';
      case 'PENDING':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#C83232] mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading employee details...</p>
        </div>
      </div>
    );
  }

  if (!employee) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <AlertCircle className="h-12 w-12 text-red-500 mx-auto" />
          <p className="mt-4 text-gray-600">Employee not found</p>
          <button
            onClick={() => router.push('/employer/employees')}
            className="mt-4 text-[#C83232] hover:underline"
          >
            Back to Employees
          </button>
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
            </button>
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
      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="mb-8">
          <button
            onClick={() => router.push('/employer/employees')}
            className="mb-4 flex items-center text-sm text-gray-600 hover:text-gray-900"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Employees
          </button>
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Employee Details</h2>
              <p className="mt-2 text-gray-600">View and manage employee information</p>
            </div>
            {!isEditing && (
              <div className="flex items-center space-x-3">
                <button
                  onClick={handleEditToggle}
                  className="flex items-center space-x-2 rounded-md border border-[#C83232] bg-white px-4 py-2 text-sm font-medium text-[#C83232] hover:bg-[#C83232] hover:text-white transition-colors"
                >
                  <Edit className="h-4 w-4" />
                  <span>Edit</span>
                </button>
                <button
                  onClick={handleDelete}
                  className="flex items-center space-x-2 rounded-md border border-red-600 bg-white px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-600 hover:text-white transition-colors"
                >
                  <Trash2 className="h-4 w-4" />
                  <span>Delete</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Success Message */}
        {success && (
          <div className="mb-6 rounded-lg bg-green-50 border border-green-200 p-4">
            <div className="flex items-center">
              <CheckCircle className="h-5 w-5 text-green-400" />
              <p className="ml-3 text-sm font-medium text-green-800">{success}</p>
            </div>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="mb-6 rounded-lg bg-red-50 border border-red-200 p-4">
            <div className="flex items-center">
              <AlertCircle className="h-5 w-5 text-red-400" />
              <p className="ml-3 text-sm font-medium text-red-800">{error}</p>
            </div>
          </div>
        )}

        {/* Employee Information Card */}
        <div className="space-y-6">
          {/* Header Section */}
          <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="h-16 w-16 flex-shrink-0 rounded-full bg-[#C83232] flex items-center justify-center text-white text-2xl font-bold">
                  {employee.firstName[0]}
                  {employee.lastName[0]}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">
                    {employee.firstName} {employee.lastName}
                  </h3>
                  <p className="text-sm text-gray-500">{employee.position || 'No position specified'}</p>
                </div>
              </div>
              <span className={`inline-flex rounded-full px-3 py-1 text-sm font-semibold ${getStatusColor(employee.status)}`}>
                {employee.status}
              </span>
            </div>
          </div>

          {/* Personal Information */}
          <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
            <h3 className="mb-4 flex items-center text-lg font-semibold text-gray-900">
              <User className="mr-2 h-5 w-5" />
              Personal Information
            </h3>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-gray-500">First Name</label>
                {isEditing ? (
                  <input
                    type="text"
                    name="firstName"
                    value={editData?.firstName || ''}
                    onChange={handleChange}
                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-[#C83232] focus:outline-none focus:ring-1 focus:ring-[#C83232]"
                  />
                ) : (
                  <p className="mt-1 text-sm text-gray-900">{employee.firstName}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-500">Last Name</label>
                {isEditing ? (
                  <input
                    type="text"
                    name="lastName"
                    value={editData?.lastName || ''}
                    onChange={handleChange}
                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-[#C83232] focus:outline-none focus:ring-1 focus:ring-[#C83232]"
                  />
                ) : (
                  <p className="mt-1 text-sm text-gray-900">{employee.lastName}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-500">ID Number</label>
                <p className="mt-1 text-sm text-gray-900">{employee.idNumber}</p>
                <p className="mt-1 text-xs text-gray-400">Cannot be changed</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-500">Email</label>
                {isEditing ? (
                  <input
                    type="email"
                    name="email"
                    value={editData?.email || ''}
                    onChange={handleChange}
                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-[#C83232] focus:outline-none focus:ring-1 focus:ring-[#C83232]"
                  />
                ) : (
                  <p className="mt-1 text-sm text-gray-900">{employee.email}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-500">Phone Number</label>
                {isEditing ? (
                  <input
                    type="tel"
                    name="phoneNumber"
                    value={editData?.phoneNumber || ''}
                    onChange={handleChange}
                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-[#C83232] focus:outline-none focus:ring-1 focus:ring-[#C83232]"
                  />
                ) : (
                  <p className="mt-1 text-sm text-gray-900">{employee.phoneNumber || 'Not provided'}</p>
                )}
              </div>
            </div>
          </div>

          {/* Employment Information */}
          <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
            <h3 className="mb-4 flex items-center text-lg font-semibold text-gray-900">
              <Briefcase className="mr-2 h-5 w-5" />
              Employment Information
            </h3>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-gray-500">Position</label>
                {isEditing ? (
                  <input
                    type="text"
                    name="position"
                    value={editData?.position || ''}
                    onChange={handleChange}
                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-[#C83232] focus:outline-none focus:ring-1 focus:ring-[#C83232]"
                  />
                ) : (
                  <p className="mt-1 text-sm text-gray-900">{employee.position || 'Not specified'}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-500">Employment Type</label>
                {isEditing ? (
                  <select
                    name="employmentType"
                    value={editData?.employmentType || ''}
                    onChange={handleChange}
                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-[#C83232] focus:outline-none focus:ring-1 focus:ring-[#C83232]"
                  >
                    <option value="PERMANENT">Permanent</option>
                    <option value="CONTRACT">Contract</option>
                    <option value="TEMPORARY">Temporary</option>
                    <option value="PART_TIME">Part-Time</option>
                  </select>
                ) : (
                  <p className="mt-1 text-sm text-gray-900">{employee.employmentType}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-500">Monthly Salary</label>
                {isEditing ? (
                  <input
                    type="number"
                    name="salary"
                    value={editData?.salary || ''}
                    onChange={handleChange}
                    min="0"
                    step="0.01"
                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-[#C83232] focus:outline-none focus:ring-1 focus:ring-[#C83232]"
                  />
                ) : (
                  <p className="mt-1 text-sm text-gray-900">R {employee.salary.toLocaleString()}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-500">Start Date</label>
                <p className="mt-1 text-sm text-gray-900">
                  {new Date(employee.dateJoined).toLocaleDateString('en-ZA', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-500">Status</label>
                {isEditing ? (
                  <select
                    name="status"
                    value={editData?.status || ''}
                    onChange={handleChange}
                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-[#C83232] focus:outline-none focus:ring-1 focus:ring-[#C83232]"
                  >
                    <option value="ACTIVE">Active</option>
                    <option value="INACTIVE">Inactive</option>
                    <option value="PENDING">Pending</option>
                  </select>
                ) : (
                  <span className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold ${getStatusColor(employee.status)}`}>
                    {employee.status}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Action Buttons for Edit Mode */}
          {isEditing && (
            <div className="flex items-center justify-end space-x-4">
              <button
                onClick={handleEditToggle}
                disabled={isSaving}
                className="flex items-center space-x-2 rounded-md border border-gray-300 bg-white px-6 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50"
              >
                <X className="h-4 w-4" />
                <span>Cancel</span>
              </button>
              <button
                onClick={handleSave}
                disabled={isSaving}
                className="flex items-center space-x-2 rounded-md bg-[#C83232] px-6 py-2 text-sm font-medium text-white hover:bg-[#A62929] disabled:opacity-50"
              >
                {isSaving ? (
                  <>
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                    <span>Saving...</span>
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4" />
                    <span>Save Changes</span>
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
