'use client';

import { useState, useEffect } from 'react';

interface CaptchaSimpleProps {
  onCaptchaChange: (captchaId: string, userInput: string) => void;
}

/**
 * Simplified Captcha component for debugging
 * Uses direct fetch instead of axios
 */
export default function CaptchaSimple({ onCaptchaChange }: CaptchaSimpleProps) {
  const [captchaData, setCaptchaData] = useState<any>(null);
  const [userInput, setUserInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    loadCaptcha();
  }, []);

  useEffect(() => {
    if (captchaData) {
      onCaptchaChange(captchaData.captchaId, userInput);
    }
  }, [captchaData, userInput, onCaptchaChange]);

  const loadCaptcha = async () => {
    setIsLoading(true);
    setError('');

    const apiUrl = 'http://localhost:8055/uif-online/captcha/generate';

    console.log('[CAPTCHA SIMPLE] Fetching from:', apiUrl);

    try {
      const response = await fetch(apiUrl, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json'
        }
      });

      console.log('[CAPTCHA SIMPLE] Response status:', response.status);
      console.log('[CAPTCHA SIMPLE] Response headers:', response.headers);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log('[CAPTCHA SIMPLE] Success! Captcha ID:', data.captchaId);

      setCaptchaData(data);
      setError('');
    } catch (err: any) {
      console.error('[CAPTCHA SIMPLE] Error:', err);
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.toUpperCase();
    setUserInput(value);
  };

  return (
    <div>
      <label className="label">Security Code (Simple Test)</label>

      {error && (
        <div className="mb-2 rounded bg-red-100 p-2 text-sm text-red-600">
          Error: {error}
        </div>
      )}

      <div className="mb-2 flex items-center space-x-2">
        <div className="relative flex h-16 w-48 items-center justify-center rounded-md border border-gray-300 bg-gray-50">
          {isLoading ? (
            <div className="flex items-center space-x-2">
              <div className="h-4 w-4 animate-spin rounded-full border-2 border-gray-300 border-t-primary"></div>
              <span className="text-sm text-gray-500">Loading...</span>
            </div>
          ) : captchaData ? (
            <img
              src={captchaData.imageBase64}
              alt="Security code"
              className="h-full w-full object-contain"
            />
          ) : (
            <span className="text-sm text-gray-500">Click Refresh</span>
          )}
        </div>

        <button
          type="button"
          onClick={loadCaptcha}
          disabled={isLoading}
          className="flex h-16 w-16 items-center justify-center rounded-md border border-gray-300 bg-white text-gray-700 transition-colors hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
          title="Refresh security code"
        >
          <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
        </button>
      </div>

      <input
        type="text"
        value={userInput}
        onChange={handleInputChange}
        className="input"
        placeholder="Enter the security code"
        autoComplete="off"
      />
    </div>
  );
}
