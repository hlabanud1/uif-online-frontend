'use client';

import { useSearchParams } from 'next/navigation';
import Link from 'next/link';

export default function AuthErrorPage() {
  const searchParams = useSearchParams();
  const error = searchParams.get('error');

  // Map NextAuth error codes to user-friendly messages
  const getErrorMessage = (errorCode: string | null) => {
    switch (errorCode) {
      case 'CredentialsSignin':
        return 'Invalid username or password. Please check your credentials and try again.';
      case 'Configuration':
        return 'There is a problem with the server configuration. Please contact support.';
      case 'AccessDenied':
        return 'You do not have permission to access this resource.';
      case 'Verification':
        return 'The verification token has expired or has already been used.';
      case 'OAuthSignin':
      case 'OAuthCallback':
      case 'OAuthCreateAccount':
      case 'EmailCreateAccount':
      case 'Callback':
        return 'An error occurred during the authentication process. Please try again.';
      case 'SessionRequired':
        return 'Your session has expired. Please sign in again.';
      default:
        return 'An unexpected error occurred. Please try again or contact support if the problem persists.';
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md">
        <div className="card p-8">
          {/* Error Icon */}
          <div className="mb-6 flex justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-100">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="h-8 w-8 text-red-600"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z"
                />
              </svg>
            </div>
          </div>

          {/* Error Title */}
          <h2 className="mb-4 text-center text-2xl font-bold text-gray-900">
            Authentication Error
          </h2>

          {/* Error Message */}
          <p className="mb-6 text-center text-gray-600">
            {getErrorMessage(error)}
          </p>

          {/* Error Code (if available) */}
          {error && (
            <div className="mb-6 rounded-lg bg-gray-100 p-3">
              <p className="text-center text-sm text-gray-500">
                Error Code: <span className="font-mono font-medium text-gray-700">{error}</span>
              </p>
            </div>
          )}

          {/* Actions */}
          <div className="space-y-3">
            <Link href="/auth/login" className="btn btn-primary w-full block text-center">
              Try Again
            </Link>
            <Link
              href="/"
              className="btn btn-secondary w-full block text-center"
            >
              Go to Home
            </Link>
          </div>

          {/* Support Info */}
          <div className="mt-6 border-t border-gray-200 pt-6 text-center">
            <p className="text-sm text-gray-600">
              Need help?{' '}
              <a href="tel:0800030007" className="link">
                Call 0800 030 007
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
