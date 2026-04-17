'use client';

import { useState, useEffect } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'react-toastify';
import Captcha from '@/components/ui/Captcha';

const loginSchema = z.object({
  username: z.string().min(1, 'Username is required'),
  password: z.string().min(1, 'Password is required'),
  realm: z.enum(['backoffice', 'employer', 'employee']),
});

type LoginFormData = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [captchaId, setCaptchaId] = useState('');
  const [captchaInput, setCaptchaInput] = useState('');
  const [deviceInfo, setDeviceInfo] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  // Get device info only on client side to avoid hydration error
  useEffect(() => {
    if (typeof navigator !== 'undefined') {
      const userAgent = navigator.userAgent;
      console.log('[DeviceInfo] User Agent:', userAgent);

      // Parse OS information from user agent
      let os = 'Unknown OS';
      if (userAgent.includes('Mac OS X')) {
        const match = userAgent.match(/Mac OS X ([\d_]+)/);
        if (match) {
          os = 'Mac OS ' + match[1].replace(/_/g, '.');
        }
      } else if (userAgent.includes('Windows')) {
        const match = userAgent.match(/Windows NT ([\d.]+)/);
        if (match) {
          const version = match[1];
          const windowsVersions: Record<string, string> = {
            '10.0': 'Windows 10/11',
            '6.3': 'Windows 8.1',
            '6.2': 'Windows 8',
            '6.1': 'Windows 7'
          };
          os = windowsVersions[version] || 'Windows NT ' + version;
        }
      } else if (userAgent.includes('Linux')) {
        os = 'Linux';
      }

      // Parse browser information
      const browser = userAgent.match(/Chrome\/[\d.]+|Safari\/[\d.]+|Firefox\/[\d.]+|Edg\/[\d.]+/)?.[0] || 'Browser';

      const deviceString = `${os} - ${browser}`;
      console.log('[DeviceInfo] Set:', deviceString);
      setDeviceInfo(deviceString);
    } else {
      console.log('[DeviceInfo] Navigator not available');
    }
  }, []);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      realm: 'backoffice',
    },
  });

  const handleCaptchaChange = (id: string, input: string) => {
    setCaptchaId(id);
    setCaptchaInput(input);
  };

  const onSubmit = async (data: LoginFormData) => {
    setIsLoading(true);

    try {
      const result = await signIn('credentials', {
        username: data.username,
        password: data.password,
        realm: data.realm,
        captchaId: captchaId,
        captchaInput: captchaInput,
        redirect: false,
      });

      if (result?.error) {
        toast.error('Invalid username or password');
      } else {
        toast.success('Login successful');
        // Redirect to backoffice dashboard
        router.push('/backoffice/dashboard');
      }
    } catch (error) {
      toast.error('An error occurred during login');
      console.error('Login error:', error);
    } finally {
      setIsLoading(false);
    }
  };


  return (
    <div className="flex h-screen overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Left Side - Branding */}
      <div className="hidden w-1/2 bg-gradient-to-br from-[#2B2F5C] via-[#0B5394] to-[#0F74BC] lg:flex relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }}></div>
        </div>

        <div className="relative flex flex-col items-center justify-center p-8 text-white w-full">
          {/* Logos */}
          <div className="mb-8 flex items-center space-x-4 animate-fade-in">
            <div className="h-20 w-auto bg-white rounded-xl p-2 shadow-2xl flex items-center justify-center transform hover:scale-105 transition-transform duration-300">
              <img
                src="/images/employment-labour-logo.png"
                alt="Department of Employment and Labour"
                className="h-full w-auto object-contain"
              />
            </div>
            <div className="h-20 w-auto bg-white rounded-xl p-2 shadow-2xl flex items-center justify-center transform hover:scale-105 transition-transform duration-300">
              <img
                src="/images/uif-department-logo.png"
                alt="UIF Logo"
                className="h-full w-auto object-contain"
              />
            </div>
          </div>

          <div className="text-center space-y-3 animate-fade-in-up max-w-lg">
            <h1 className="text-4xl font-bold tracking-tight drop-shadow-lg">
              UIF Online System
            </h1>
            <p className="text-xl font-light opacity-95 flex items-center justify-center gap-2">
              <span className="inline-block w-2 h-2 bg-white rounded-full animate-pulse"></span>
              Fast
              <span className="inline-block w-2 h-2 bg-white rounded-full animate-pulse delay-75"></span>
              Simple
              <span className="inline-block w-2 h-2 bg-white rounded-full animate-pulse delay-150"></span>
              Secure
            </p>

            <div className="space-y-2 pt-4">
              <p className="text-base font-medium">
                Department of Employment and Labour
              </p>
              <p className="text-base opacity-90">
                Unemployment Insurance Fund
              </p>
              <div className="h-px w-20 mx-auto bg-white opacity-30"></div>
              <p className="text-xs opacity-80 leading-relaxed px-4">
                Access your backoffice portal to manage employer registrations, verify documents,
                and ensure compliance with UIF regulations.
              </p>
            </div>

            {/* Features - Compact */}
            <div className="mt-6 grid grid-cols-3 gap-4 px-4">
              <div className="text-center space-y-1">
                <div className="mx-auto w-10 h-10 bg-white bg-opacity-20 rounded-lg flex items-center justify-center backdrop-blur-sm">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <p className="text-xs font-medium">Secure</p>
              </div>
              <div className="text-center space-y-1">
                <div className="mx-auto w-10 h-10 bg-white bg-opacity-20 rounded-lg flex items-center justify-center backdrop-blur-sm">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <p className="text-xs font-medium">Fast</p>
              </div>
              <div className="text-center space-y-1">
                <div className="mx-auto w-10 h-10 bg-white bg-opacity-20 rounded-lg flex items-center justify-center backdrop-blur-sm">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <p className="text-xs font-medium">Compliant</p>
              </div>
            </div>
          </div>

          {/* Current Device Info - Compact */}
          <div className="mt-6 w-full max-w-sm">
            <div className="rounded-xl bg-white bg-opacity-10 backdrop-blur-md p-2.5 border border-white border-opacity-20">
              <p className="text-xs font-medium text-white opacity-75">Device: <span className="font-mono">{deviceInfo || 'Loading...'}</span></p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="flex w-full items-center justify-center p-3 lg:w-1/2 overflow-y-auto">
        <div className="w-full max-w-md animate-fade-in-up my-2">
          {/* Mobile Logo */}
          <div className="mb-2 flex justify-center lg:hidden">
            <img
              src="/images/uif-department-logo.png"
              alt="UIF Logo"
              className="h-10 w-auto"
            />
          </div>

          <div className="card p-5 md:p-6 shadow-2xl border-t-4 border-[#2B2F5C]">
            <div className="mb-4 text-center">
              <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#2B2F5C] to-[#0B5394]">
                <svg className="h-5 w-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <h2 className="text-xl font-bold text-gray-900">Welcome Back</h2>
              <p className="mt-0.5 text-[10px] text-gray-600">Sign in to access your backoffice portal</p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
              {/* Portal Selection */}
              <div className="group">
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  <span className="flex items-center gap-1.5">
                    <svg className="w-3.5 h-3.5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                    Select Portal
                  </span>
                </label>
                <select
                  {...register('realm')}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2B2F5C] focus:border-transparent transition-all duration-200 bg-white hover:border-gray-400 cursor-pointer"
                >
                  <option value="backoffice">🏢 Backoffice Portal</option>
                  <option value="employer">🏭 Employer Portal</option>
                  <option value="employee">👤 Employee Portal</option>
                </select>
                {errors.realm && (
                  <p className="mt-2 text-xs text-red-600 flex items-center gap-1">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    {errors.realm.message}
                  </p>
                )}
              </div>

              {/* Username */}
              <div className="group">
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  <span className="flex items-center gap-1.5">
                    <svg className="w-3.5 h-3.5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                    Username
                  </span>
                </label>
                <input
                  type="text"
                  {...register('username')}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2B2F5C] focus:border-transparent transition-all duration-200 placeholder-gray-400 hover:border-gray-400"
                  placeholder="Enter username"
                  autoComplete="username"
                />
                {errors.username && (
                  <p className="mt-2 text-xs text-red-600 flex items-center gap-1">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    {errors.username.message}
                  </p>
                )}
              </div>

              {/* Password */}
              <div className="group">
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  <span className="flex items-center gap-1.5">
                    <svg className="w-3.5 h-3.5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                    Password
                  </span>
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    {...register('password')}
                    className="w-full px-3 py-2 pr-10 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2B2F5C] focus:border-transparent transition-all duration-200 placeholder-gray-400 hover:border-gray-400"
                    placeholder="Enter password"
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-gray-600 transition-colors duration-200"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    tabIndex={-1}
                  >
                    {showPassword ? (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={1.5}
                        stroke="currentColor"
                        className="h-4 w-4"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88"
                        />
                      </svg>
                    ) : (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={1.5}
                        stroke="currentColor"
                        className="h-4 w-4"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                      </svg>
                    )}
                  </button>
                </div>
                {errors.password && (
                  <p className="mt-2 text-xs text-red-600 flex items-center gap-1">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    {errors.password.message}
                  </p>
                )}
              </div>

              {/* Captcha */}
              <div className="group">
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  <span className="flex items-center gap-1.5">
                    <svg className="w-3.5 h-3.5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.040A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                    Security Verification
                  </span>
                </label>
                {/* Audio captcha disabled - can be re-enabled later */}
                <Captcha
                  onCaptchaChange={handleCaptchaChange}
                  showAudio={false}
                />
              </div>

              {/* Remember Me & Forgot Password */}
              <div className="flex items-center justify-between pt-1">
                <div className="flex items-center">
                  <input
                    id="remember-me"
                    type="checkbox"
                    className="h-3.5 w-3.5 rounded border-gray-300 text-[#2B2F5C] focus:ring-[#2B2F5C] focus:ring-offset-0 transition-colors cursor-pointer"
                  />
                  <label htmlFor="remember-me" className="ml-1.5 block text-xs text-gray-700 cursor-pointer select-none">
                    Keep me signed in
                  </label>
                </div>

                <div className="text-xs">
                  <a
                    href="/auth/forgot-password"
                    className="font-medium text-[#2B2F5C] hover:text-[#0B5394] transition-colors duration-200"
                  >
                    Forgot password?
                  </a>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="relative w-full px-4 py-2.5 bg-gradient-to-r from-[#2B2F5C] to-[#0B5394] text-white font-semibold text-sm rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:transform-none overflow-hidden group"
              >
                {/* Button Background Animation */}
                <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-[#0B5394] to-[#0F74BC] opacity-0 group-hover:opacity-100 transition-opacity duration-200"></span>

                <span className="relative flex items-center justify-center gap-1.5">
                  {isLoading ? (
                    <>
                      <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      <span>Signing in...</span>
                    </>
                  ) : (
                    <>
                      <span>Sign In</span>
                      <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </>
                  )}
                </span>
              </button>
            </form>

            {/* Divider */}
            <div className="relative mt-4">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200"></div>
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="px-3 bg-white text-gray-500 font-medium">Need help?</span>
              </div>
            </div>

            {/* Footer Links */}
            <div className="mt-4 grid grid-cols-2 gap-2">
              <a
                href="/auth/register"
                className="flex items-center justify-center gap-1.5 px-3 py-2 border border-gray-300 rounded-lg text-xs font-medium text-gray-700 hover:bg-gray-50 hover:border-gray-400 transition-all duration-200"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                </svg>
                Register
              </a>
              <a
                href="/help"
                className="flex items-center justify-center gap-1.5 px-3 py-2 border border-gray-300 rounded-lg text-xs font-medium text-gray-700 hover:bg-gray-50 hover:border-gray-400 transition-all duration-200"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Get Help
              </a>
            </div>
          </div>

          {/* Current Device Info - Visible on all screens */}
          <div className="mt-3 flex justify-center">
            <div className="rounded-lg bg-gray-50 border border-gray-200 px-3 py-2">
              <div className="flex items-center gap-2">
                <svg className="w-3.5 h-3.5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <div className="text-xs">
                  <span className="text-gray-500 font-medium">Device: </span>
                  <span className="text-gray-700 font-mono">{deviceInfo || 'Loading...'}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Additional Info */}
          <div className="mt-3 space-y-2 text-center">
            <div className="flex items-center justify-center gap-1.5 text-xs text-gray-500">
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              <span className="text-[10px]">256-bit SSL encryption</span>
            </div>
            <p className="text-[10px] text-gray-500 leading-relaxed px-4">
              By signing in, you agree to our{' '}
              <a href="/terms" className="text-[#2B2F5C] hover:underline">Terms</a>
              {' '}and{' '}
              <a href="/privacy" className="text-[#2B2F5C] hover:underline">Privacy Policy</a>
            </p>
            <div className="pt-1.5 border-t border-gray-100">
              <p className="text-xs text-gray-600 font-medium">
                📞 <a href="tel:0800030007" className="text-[#2B2F5C] hover:underline">0800 030 007</a>
              </p>
              <p className="text-[10px] text-gray-500">Mon-Fri 8:00 AM - 4:30 PM</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
