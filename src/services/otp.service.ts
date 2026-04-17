// API base URL - use environment variable or fallback
const API_BASE_URL = typeof window !== 'undefined'
  ? (window as any).NEXT_PUBLIC_API_BASE_URL || process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8055/uif-online'
  : process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8055/uif-online';

/**
 * Login with OTP request (matches backend LoginRequest)
 */
export interface LoginWithOtpRequest {
  username: string;
  password: string;
  portalType: 'EMPLOYER' | 'EMPLOYEE' | 'BACKOFFICE';
}

/**
 * Login with OTP response (matches backend LoginResponse)
 */
export interface LoginWithOtpResponse {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
  tokenType: string;
  passwordChangeRequired: boolean;
  // Additional fields for OTP flow (not from backend, set by frontend)
  channel?: 'sms' | 'email';
  maskedContact?: string;
}

/**
 * Verify OTP request (matches backend VerifyOtpRequest)
 */
export interface VerifyOtpRequest {
  portalType: 'EMPLOYER' | 'EMPLOYEE' | 'BACKOFFICE';
  username: string;
  otp: string;
}

/**
 * Verify OTP response (matches backend AccountResponse)
 */
export interface VerifyOtpResponse {
  message: string;
}

/**
 * OTP service for two-factor authentication
 * Integrates with Spring Boot backend OTP endpoints (BRS 6.1.1 compliance)
 */
export const otpService = {
  /**
   * POST /api/v1/accounts/login
   * Validates credentials, sends OTP email, returns JWT tokens
   *
   * @param request - Login credentials
   * @returns Promise<LoginWithOtpResponse> - JWT tokens (OTP sent separately via email)
   */
  login: async (request: LoginWithOtpRequest): Promise<LoginWithOtpResponse> => {
    const response = await fetch(`${API_BASE_URL}/api/v1/accounts/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(request),
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: 'Login failed' }));
      throw new Error(error.message || 'Invalid username or password');
    }

    const result = await response.json();
    // Add frontend-only fields for UI (OTP sent via email by backend)
    return {
      ...result,
      channel: 'email',
      maskedContact: 'your registered email'
    };
  },

  /**
   * POST /api/v1/accounts/login/verify-otp
   * Verify OTP and complete authentication
   *
   * @param request - Portal type, username, and OTP code
   * @returns Promise<VerifyOtpResponse> - Success message
   */
  verify: async (request: VerifyOtpRequest): Promise<VerifyOtpResponse> => {
    const response = await fetch(`${API_BASE_URL}/api/v1/accounts/login/verify-otp`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(request),
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: 'OTP verification failed' }));
      throw new Error(error.message || 'Invalid or expired verification code');
    }

    return await response.json();
  },

  /**
   * Resend OTP - Not implemented in backend yet
   * User would need to restart login flow
   */
  resend: async (username: string, portalType: 'EMPLOYER' | 'EMPLOYEE' | 'BACKOFFICE'): Promise<LoginWithOtpResponse> => {
    throw new Error('OTP resend not available. Please restart the login process.');
  },
};
