'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function TestDashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/login');
    }
  }, [status, router]);

  if (status === 'loading') {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="spinner"></div>
        <span className="ml-3 text-gray-600">Loading...</span>
      </div>
    );
  }

  if (!session) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow p-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Authentication Test - SUCCESS
          </h1>

          <div className="space-y-4">
            <div>
              <h2 className="text-lg font-semibold text-gray-700">Session Status:</h2>
              <p className="text-green-600 font-medium">{status}</p>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-gray-700">User Info:</h2>
              <pre className="bg-gray-100 p-4 rounded text-sm overflow-auto">
                {JSON.stringify(session.user, null, 2)}
              </pre>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-gray-700">Access Token:</h2>
              <div className="bg-gray-100 p-4 rounded text-sm overflow-auto max-h-40">
                {session.accessToken ? (
                  <span className="text-green-600 font-mono break-all">
                    {session.accessToken.substring(0, 50)}...
                  </span>
                ) : (
                  <span className="text-red-600">❌ No access token found!</span>
                )}
              </div>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-gray-700">Full Session:</h2>
              <pre className="bg-gray-100 p-4 rounded text-sm overflow-auto max-h-60">
                {JSON.stringify(session, null, 2)}
              </pre>
            </div>

            <div className="pt-4 border-t">
              <button
                onClick={() => router.push('/backoffice/dashboard')}
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 mr-2"
              >
                Go to Real Dashboard
              </button>
              <button
                onClick={() => router.push('/auth/login')}
                className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700"
              >
                Back to Login
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
