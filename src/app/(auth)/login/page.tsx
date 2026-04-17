'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'react-toastify';
import Captcha from '@/components/ui/Captcha';
import OtpInput from '@/components/auth/OtpInput';
import { getDeviceInfo, DeviceInfo } from '@/lib/utils/device';
import { deviceTrustService } from '@/services/device-trust.service';
import { validateSAIDNumber } from '@/lib/utils/sa-id-validator';
import { isValidEmail, isValidSAPhone } from '@/lib/utils/validators';
import { otpService, LoginWithOtpResponse } from '@/services/otp.service';

// ==============================================================================
// Validation Schema
// ==============================================================================

const loginSchema = z.object({
  username: z.string().min(1, 'Username is required'),
  password: z.string().min(1, 'Password is required'),
  realm: z.enum(['backoffice', 'employer', 'employee']),
  captchaId: z.string().min(1, 'Security code is required'),
  captchaInput: z.string().min(1, 'Security code is required'),
  otpChannel: z.enum(['sms', 'email']).optional(),
  rememberDevice: z.boolean().optional()
}).refine(
  (data) => {
    // For backoffice: allow employee numbers (alphanumeric, 3-20 chars)
    if (data.realm === 'backoffice') {
      return /^[A-Za-z0-9]{3,20}$/.test(data.username);
    }
    // For employer/employee: require email, SA ID, or phone
    return isValidEmail(data.username) || validateSAIDNumber(data.username).valid || isValidSAPhone(data.username);
  },
  {
    message: 'Invalid username format',
    path: ['username']
  }
).refine(
  (data) => {
    // For employer/employee: OTP channel is required
    if (data.realm === 'employer' || data.realm === 'employee') {
      return data.otpChannel !== undefined;
    }
    return true;
  },
  {
    message: 'Please select how you want to receive your verification code',
    path: ['otpChannel']
  }
);

type LoginFormData = z.infer<typeof loginSchema>;

// ==============================================================================
// Login Page Component
// ==============================================================================

export default function LoginPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [captchaId, setCaptchaId] = useState('');
  const [captchaInput, setCaptchaInput] = useState('');
  const [deviceInfo, setDeviceInfo] = useState<DeviceInfo | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [usernameType, setUsernameType] = useState<'email' | 'said' | 'phone' | 'employee' | 'unknown'>('unknown');
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [otpSessionData, setOtpSessionData] = useState<LoginWithOtpResponse | null>(null);
  const [otpError, setOtpError] = useState<string>('');
  const [isVerifyingOtp, setIsVerifyingOtp] = useState(false);
  const router = useRouter();

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors }
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      realm: 'backoffice',
      otpChannel: 'email',
      rememberDevice: false
    }
  });

  const username = watch('username');
  const realm = watch('realm');

  // Detect device info on mount
  useEffect(() => {
    const info = getDeviceInfo();
    setDeviceInfo(info);
  }, []);

  // Update hidden fields when captcha changes
  useEffect(() => {
    setValue('captchaId', captchaId);
    setValue('captchaInput', captchaInput);
  }, [captchaId, captchaInput, setValue]);

  // Detect username type for validation feedback
  useEffect(() => {
    if (!username) {
      setUsernameType('unknown');
      return;
    }

    // For backoffice, check for employee number first
    if (realm === 'backoffice' && /^[A-Za-z0-9]{3,20}$/.test(username)) {
      setUsernameType('employee');
    } else if (isValidEmail(username)) {
      setUsernameType('email');
    } else if (validateSAIDNumber(username).valid) {
      setUsernameType('said');
    } else if (isValidSAPhone(username)) {
      setUsernameType('phone');
    } else {
      setUsernameType('unknown');
    }
  }, [username, realm]);

  const handleCaptchaChange = (id: string, input: string) => {
    setCaptchaId(id);
    setCaptchaInput(input);
  };

  const onSubmit = async (data: LoginFormData) => {
    setIsLoading(true);
    setOtpError('');

    try {
      // Backoffice portal: use NextAuth with Keycloak TOTP
      if (data.realm === 'backoffice') {
        const result = await signIn('credentials', {
          username: data.username,
          password: data.password,
          realm: data.realm,
          captchaId: data.captchaId,
          captchaInput: data.captchaInput,
          callbackUrl: '/backoffice/dashboard',
          redirect: false
        });

        if (result?.error) {
          toast.error('Login failed. Please verify your credentials and security code, then try again.');
          setCaptchaInput('');
        } else if (result?.ok) {
          toast.success('Successfully authenticated. Redirecting to UIF backoffice dashboard...');

          // Register trusted device if requested
          if (data.rememberDevice && deviceInfo) {
            try {
              await deviceTrustService.register({
                userId: data.username,
                ...deviceInfo
              });
              toast.success('This device has been registered for faster future logins');
            } catch (error) {
              console.error('Failed to register trusted device:', error);
            }
          }

          await new Promise(resolve => setTimeout(resolve, 100));
          window.location.href = '/backoffice/dashboard';
        }
      }
      // Employer/Employee portals: use OTP flow
      else {
        const response = await otpService.login({
          username: data.username,
          password: data.password,
          portalType: data.realm.toUpperCase() as 'EMPLOYER' | 'EMPLOYEE'
        });

        // Store tokens and session data, then show OTP modal
        sessionStorage.setItem('tempAccessToken', response.accessToken);
        sessionStorage.setItem('tempRefreshToken', response.refreshToken);
        setOtpSessionData(response);
        setShowOtpModal(true);
        toast.success(`Verification code sent to your ${response.channel === 'sms' ? 'phone' : 'email'}`);
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unable to process login request';
      toast.error(errorMessage);
      console.error('Login error:', error);
      setCaptchaInput('');
    } finally {
      setIsLoading(false);
    }
  };

  // Handle OTP verification
  const handleOtpComplete = async (otp: string) => {
    if (!otpSessionData) return;

    setIsVerifyingOtp(true);
    setOtpError('');

    const formData = watch();

    try {
      await otpService.verify({
        portalType: formData.realm.toUpperCase() as 'EMPLOYER' | 'EMPLOYEE',
        username: formData.username,
        otp
      });

      toast.success('Successfully authenticated!');

      // Retrieve tokens from temp storage and move to permanent storage
      const accessToken = sessionStorage.getItem('tempAccessToken');
      const refreshToken = sessionStorage.getItem('tempRefreshToken');

      if (accessToken && refreshToken) {
        sessionStorage.removeItem('tempAccessToken');
        sessionStorage.removeItem('tempRefreshToken');
        sessionStorage.setItem('accessToken', accessToken);
        sessionStorage.setItem('refreshToken', refreshToken);
      }

      // Register trusted device if requested
      if (formData.rememberDevice && deviceInfo) {
        try {
          await deviceTrustService.register({
            userId: formData.username,
            ...deviceInfo
          });
        } catch (error) {
          console.error('Failed to register trusted device:', error);
        }
      }

      // Redirect to appropriate dashboard
      const dashboardUrl = formData.realm === 'employer'
        ? '/employer/dashboard'
        : '/employee/dashboard';

      await new Promise(resolve => setTimeout(resolve, 100));
      window.location.href = dashboardUrl;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Invalid or expired verification code';
      setOtpError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setIsVerifyingOtp(false);
    }
  };

  // Handle OTP resend
  const handleOtpResend = async () => {
    if (!otpSessionData) return;

    const formData = watch();

    try {
      const response = await otpService.resend(
        formData.username,
        formData.realm.toUpperCase() as 'EMPLOYER' | 'EMPLOYEE'
      );
      setOtpSessionData(response);
      setOtpError('');
      toast.success(`New verification code sent to your ${response.channel === 'sms' ? 'phone' : 'email'}`);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'OTP resend is not available. Please restart the login process.';
      setOtpError(errorMessage);
      toast.error(errorMessage);
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Left Side - Branding */}
      <div className="hidden w-1/2 bg-gradient-to-br from-[#3B2F5C] via-[#5C2F4C] to-[#C83232] lg:block">
        <div className="flex h-full flex-col items-center justify-center p-12 text-white">
          {/* Logos */}
          <div className="mb-8 flex space-x-8">
            <div className="rounded-lg bg-white p-4">
              <Image
                src="/images/employment-labour-logo.png"
                alt="Department of Employment and Labour"
                width={200}
                height={80}
                className="h-20 w-auto object-contain"
                priority
              />
            </div>
            <div className="rounded-lg bg-white p-4">
              <Image
                src="/images/uif-department-logo.png"
                alt="Unemployment Insurance Fund"
                width={180}
                height={80}
                className="h-20 w-auto object-contain"
                priority
              />
            </div>
          </div>

          <h1 className="mb-4 text-4xl font-bold">UIF Online System</h1>
          <p className="mb-8 text-xl">Fast. Simple. Secure</p>

          <div className="max-w-md text-center">
            <p className="mb-4 text-lg">
              Department of Employment and Labour - Unemployment Insurance Fund
            </p>
            <p className="text-sm opacity-90">
              Access your employer portal, submit declarations, manage employees, and track your UIF
              contributions securely online.
            </p>
          </div>

          {/* Device Info Display */}
          {deviceInfo && (
            <div className="mt-8 rounded-lg bg-white/10 px-6 py-4 backdrop-blur-sm">
              <p className="text-xs opacity-75">Current Device:</p>
              <p className="text-sm font-medium">{deviceInfo.deviceName}</p>
            </div>
          )}
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="flex w-full items-center justify-center p-8 lg:w-1/2">
        <div className="w-full max-w-md">
          <div className="card p-8">
            <div className="mb-8 text-center">
              <h2 className="text-2xl font-bold text-gray-900">Sign In</h2>
              <p className="mt-2 text-sm text-gray-600">Enter your credentials to access the portal</p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Portal Selection */}
              <div>
                <label className="label">Select Portal</label>
                <select {...register('realm')} className="input">
                  <option value="backoffice">Backoffice Portal</option>
                  <option value="employer">Employer Portal</option>
                  <option value="employee">Employee Portal</option>
                </select>
                {errors.realm && <p className="mt-1 text-xs text-red-600">{errors.realm.message}</p>}
              </div>

              {/* Username with real-time validation feedback */}
              <div>
                <label className="label">Username</label>
                <div className="relative">
                  <input
                    type="text"
                    {...register('username')}
                    className={`input ${errors.username ? 'border-red-500' : ''}`}
                    placeholder={
                      realm === 'backoffice'
                        ? 'Employee number (e.g., UIF001)'
                        : 'Email, SA ID number, or phone number'
                    }
                    autoComplete="username"
                  />
                  {username && usernameType !== 'unknown' && (
                    <div className="absolute right-3 top-1/2 -translate-y-1/2">
                      <div className="flex items-center space-x-1 text-xs text-green-600">
                        <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                          <path
                            fillRule="evenodd"
                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <span className="capitalize">{usernameType}</span>
                      </div>
                    </div>
                  )}
                </div>
                {errors.username && (
                  <p className="mt-1 text-xs text-red-600">{errors.username.message}</p>
                )}
                {!errors.username && username && usernameType === 'employee' && (
                  <p className="mt-1 text-xs text-green-600">Valid employee number</p>
                )}
                {!errors.username && username && usernameType === 'said' && (
                  <p className="mt-1 text-xs text-green-600">Valid SA ID number detected</p>
                )}
              </div>

              {/* Password */}
              <div>
                <label className="label">Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    {...register('password')}
                    className="input pr-10"
                    placeholder="Enter your password"
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                  >
                    {showPassword ? (
                      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
                        />
                      </svg>
                    ) : (
                      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                        />
                      </svg>
                    )}
                  </button>
                </div>
                {errors.password && (
                  <p className="mt-1 text-xs text-red-600">{errors.password.message}</p>
                )}
              </div>

              {/* Captcha Component - Required for ALL portals per BRS 6.1.1 */}
              <Captcha onCaptchaChange={handleCaptchaChange} showAudio={true} />
              {errors.captchaInput && (
                <p className="mt-1 text-xs text-red-600">{errors.captchaInput.message}</p>
              )}

              {/* OTP Channel Selection - Only for Employer/Employee portals */}
              {(realm === 'employer' || realm === 'employee') && (
                <div>
                  <label className="label">How would you like to receive your verification code?</label>
                  <div className="flex space-x-4">
                    <label className="flex items-center cursor-pointer">
                      <input
                        type="radio"
                        {...register('otpChannel')}
                        value="email"
                        className="h-4 w-4 border-gray-300 text-secondary focus:ring-secondary"
                      />
                      <span className="ml-2 text-sm text-gray-900 flex items-center">
                        <svg className="h-5 w-5 mr-1 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                        Email
                      </span>
                    </label>
                    <label className="flex items-center cursor-pointer">
                      <input
                        type="radio"
                        {...register('otpChannel')}
                        value="sms"
                        className="h-4 w-4 border-gray-300 text-secondary focus:ring-secondary"
                      />
                      <span className="ml-2 text-sm text-gray-900 flex items-center">
                        <svg className="h-5 w-5 mr-1 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                        </svg>
                        SMS
                      </span>
                    </label>
                  </div>
                  {errors.otpChannel && (
                    <p className="mt-1 text-xs text-red-600">{errors.otpChannel.message}</p>
                  )}
                </div>
              )}

              {/* Remember Device & Forgot Password */}
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <input
                    id="remember-device"
                    type="checkbox"
                    {...register('rememberDevice')}
                    className="h-4 w-4 rounded border-gray-300 text-secondary focus:ring-secondary"
                  />
                  <label htmlFor="remember-device" className="ml-2 block text-sm text-gray-900">
                    Trust this device
                  </label>
                </div>

                <div className="text-sm">
                  <a href="/auth/forgot-password" className="link">
                    Forgot password?
                  </a>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading || !captchaId || !captchaInput}
                className="btn btn-primary w-full disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isLoading ? (
                  <>
                    <div className="spinner mr-2"></div>
                    Signing in...
                  </>
                ) : (
                  'Sign In'
                )}
              </button>
            </form>

            {/* Footer Links */}
            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600">
                Don't have an account?{' '}
                <a href="/auth/register" className="link">
                  Register here
                </a>
              </p>
            </div>
          </div>

          {/* Additional Info */}
          <div className="mt-6 text-center text-xs text-gray-500">
            <p>By signing in, you agree to our Terms of Service and Privacy Policy</p>
            <p className="mt-2">For assistance, contact the UIF helpdesk at 0800 030 007</p>
          </div>
        </div>
      </div>

      {/* OTP Verification Modal */}
      {showOtpModal && otpSessionData && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="relative w-full max-w-md rounded-lg bg-white p-8 shadow-xl">
            {/* Close button */}
            <button
              onClick={() => {
                setShowOtpModal(false);
                setOtpError('');
              }}
              className="absolute right-4 top-4 text-gray-400 hover:text-gray-600"
              disabled={isVerifyingOtp}
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* OTP Input Component */}
            <OtpInput
              length={6}
              onComplete={handleOtpComplete}
              onResend={handleOtpResend}
              expiresIn={otpSessionData.expiresIn}
              resendCooldown={30}
              disabled={isVerifyingOtp}
              error={otpError}
              maskedContact={otpSessionData.maskedContact}
              channel={otpSessionData.channel}
            />

            {/* Loading overlay */}
            {isVerifyingOtp && (
              <div className="absolute inset-0 flex items-center justify-center rounded-lg bg-white bg-opacity-75">
                <div className="text-center">
                  <div className="spinner mb-2 h-8 w-8"></div>
                  <p className="text-sm text-gray-600">Verifying code...</p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
