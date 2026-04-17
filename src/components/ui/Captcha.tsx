'use client';

import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { captchaService, CaptchaResponse } from '@/services/captcha.service';

interface CaptchaProps {
  onCaptchaChange: (captchaId: string, userInput: string) => void;
  className?: string;
  showAudio?: boolean; // Audio functionality disabled for now - can be re-enabled later
}

/**
 * Production-grade CAPTCHA component
 * Integrates with Spring Boot backend captcha service
 */
export default function Captcha({
  onCaptchaChange,
  className = '',
  // showAudio = false // Audio disabled - uncomment when needed
}: CaptchaProps) {
  const [captchaData, setCaptchaData] = useState<CaptchaResponse | null>(null);
  const [userInput, setUserInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  // const [isPlayingAudio, setIsPlayingAudio] = useState(false); // Audio disabled

  // Load captcha on mount
  useEffect(() => {
    loadCaptcha();
  }, []);

  // Notify parent of changes
  useEffect(() => {
    if (captchaData) {
      onCaptchaChange(captchaData.captchaId, userInput);
    }
  }, [captchaData, userInput, onCaptchaChange]);

  const loadCaptcha = async () => {
    setIsLoading(true);
    try {
      const data = await captchaService.generate();
      setCaptchaData(data);
      setUserInput('');
    } catch (error) {
      console.error('Failed to load captcha:', error);
      toast.error('Unable to generate security verification code. Please refresh the page and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const refreshCaptcha = async () => {
    if (!captchaData) return;

    setIsLoading(true);
    try {
      const data = await captchaService.refresh(captchaData.captchaId);
      setCaptchaData(data);
      setUserInput('');
      toast.success('New security code generated successfully');
    } catch (error) {
      console.error('Failed to refresh captcha:', error);
      toast.error('Unable to refresh security code. Please reload the page or contact UIF support if the issue persists.');
    } finally {
      setIsLoading(false);
    }
  };

  /* Audio functionality disabled - can be re-enabled later
  const playAudio = async () => {
    if (!captchaData || isPlayingAudio) return;

    setIsPlayingAudio(true);
    try {
      await captchaService.playAudio(captchaData.captchaId);
    } catch (error) {
      console.error('Failed to play audio:', error);
      toast.error('Failed to play audio captcha. Please try again.');
    } finally {
      setIsPlayingAudio(false);
    }
  };
  */

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setUserInput(value);
  };

  return (
    <div className={className}>
      {/* CAPTCHA Display - Production Grade */}
      <div className="flex items-center gap-2">
        {/* Captcha Image */}
        <div className="relative flex h-12 flex-1 items-center justify-center rounded-md border border-gray-200 bg-white overflow-hidden shadow-sm">
          {isLoading ? (
            <div className="flex items-center gap-2">
              <div className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-gray-300 border-t-[#2B2F5C]"></div>
              <span className="text-xs text-gray-500">Loading...</span>
            </div>
          ) : captchaData ? (
            <img
              src={captchaData.imageBase64.startsWith('data:') ? captchaData.imageBase64 : `data:image/png;base64,${captchaData.imageBase64}`}
              alt="Security verification code"
              className="h-full w-full object-contain"
            />
          ) : (
            <span className="text-xs text-gray-400">Failed to load</span>
          )}
        </div>

        {/* Refresh Button */}
        <button
          type="button"
          onClick={refreshCaptcha}
          disabled={isLoading}
          className="flex h-12 w-12 items-center justify-center rounded-md border border-gray-200 bg-white text-gray-600 transition-all hover:bg-gray-50 hover:border-[#2B2F5C] hover:text-[#2B2F5C] disabled:cursor-not-allowed disabled:opacity-50 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#2B2F5C] focus:ring-offset-1"
          title="Refresh security code"
          aria-label="Refresh CAPTCHA"
        >
          <svg
            className={`h-4.5 w-4.5 ${isLoading ? 'animate-spin' : ''}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
            />
          </svg>
        </button>

        {/* Audio Button - Disabled for now
        {showAudio && (
          <button
            type="button"
            onClick={playAudio}
            disabled={isLoading || isPlayingAudio || !captchaData}
            className="flex h-12 w-12 items-center justify-center rounded-md border border-gray-200 bg-white text-gray-600 transition-all hover:bg-gray-50 hover:border-[#2B2F5C] hover:text-[#2B2F5C] disabled:cursor-not-allowed disabled:opacity-50 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#2B2F5C] focus:ring-offset-1"
            title="Play audio captcha"
            aria-label="Play audio CAPTCHA"
          >
            <svg
              className={`h-4.5 w-4.5 ${isPlayingAudio ? 'animate-pulse' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"
              />
            </svg>
          </button>
        )}
        */}
      </div>

      {/* Input Field */}
      <input
        type="text"
        value={userInput}
        onChange={handleInputChange}
        className="mt-2 w-full rounded-md border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-900 placeholder-gray-400 shadow-sm transition-all focus:border-[#2B2F5C] focus:outline-none focus:ring-2 focus:ring-[#2B2F5C] focus:ring-offset-1 disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-500"
        placeholder="Enter the security code"
        autoComplete="off"
        maxLength={6}
        disabled={isLoading || !captchaData}
        aria-label="Enter CAPTCHA code"
        aria-required="true"
      />

      {/* Help Text */}
      <p className="mt-1.5 text-xs text-gray-500">
        Type the characters shown in the image above
      </p>
    </div>
  );
}
