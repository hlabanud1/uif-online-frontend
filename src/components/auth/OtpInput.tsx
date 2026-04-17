'use client';

import { useState, useRef, useEffect, KeyboardEvent, ClipboardEvent } from 'react';

interface OtpInputProps {
  length?: number;
  onComplete: (otp: string) => void;
  onResend: () => void;
  expiresIn: number; // seconds
  resendCooldown?: number; // seconds
  disabled?: boolean;
  error?: string;
  maskedContact?: string;
  channel?: 'sms' | 'email';
}

export default function OtpInput({
  length = 6,
  onComplete,
  onResend,
  expiresIn,
  resendCooldown = 30,
  disabled = false,
  error,
  maskedContact,
  channel = 'sms'
}: OtpInputProps) {
  const [otp, setOtp] = useState<string[]>(Array(length).fill(''));
  const [timeLeft, setTimeLeft] = useState(expiresIn);
  const [resendTimeLeft, setResendTimeLeft] = useState(resendCooldown);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Countdown timer for OTP expiry
  useEffect(() => {
    if (timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  // Countdown timer for resend cooldown
  useEffect(() => {
    if (resendTimeLeft <= 0) return;

    const timer = setInterval(() => {
      setResendTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [resendTimeLeft]);

  // Format time as MM:SS
  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // Handle input change
  const handleChange = (index: number, value: string) => {
    // Only allow digits
    if (value && !/^\d$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }

    // Call onComplete if all digits entered
    if (newOtp.every((digit) => digit !== '') && newOtp.join('').length === length) {
      onComplete(newOtp.join(''));
    }
  };

  // Handle backspace
  const handleKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace') {
      if (!otp[index] && index > 0) {
        // Focus previous input if current is empty
        inputRefs.current[index - 1]?.focus();
      } else {
        // Clear current input
        const newOtp = [...otp];
        newOtp[index] = '';
        setOtp(newOtp);
      }
    } else if (e.key === 'ArrowLeft' && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === 'ArrowRight' && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  // Handle paste
  const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text/plain').trim();

    // Only process if pasted data is digits and matches length
    if (!/^\d+$/.test(pastedData) || pastedData.length !== length) return;

    const newOtp = pastedData.split('');
    setOtp(newOtp);

    // Focus last input
    inputRefs.current[length - 1]?.focus();

    // Auto-submit
    onComplete(pastedData);
  };

  // Handle resend
  const handleResend = () => {
    if (resendTimeLeft > 0 || disabled) return;

    // Clear OTP inputs
    setOtp(Array(length).fill(''));
    inputRefs.current[0]?.focus();

    // Reset timers
    setTimeLeft(expiresIn);
    setResendTimeLeft(resendCooldown);

    onResend();
  };

  return (
    <div className="flex flex-col items-center space-y-6">
      {/* Header */}
      <div className="text-center">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          Enter Verification Code
        </h3>
        <p className="text-sm text-gray-600">
          We sent a 6-digit code to {channel === 'sms' ? 'your phone' : 'your email'}
          {maskedContact && (
            <span className="block font-medium text-gray-700 mt-1">
              {maskedContact}
            </span>
          )}
        </p>
      </div>

      {/* OTP Input Boxes */}
      <div className="flex space-x-3">
        {Array.from({ length }).map((_, index) => (
          <input
            key={index}
            ref={(el) => { inputRefs.current[index] = el; }}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={otp[index]}
            onChange={(e) => handleChange(index, e.target.value)}
            onKeyDown={(e) => handleKeyDown(index, e)}
            onPaste={index === 0 ? handlePaste : undefined}
            disabled={disabled || timeLeft === 0}
            className={`
              w-12 h-14 text-center text-2xl font-semibold
              border-2 rounded-lg
              focus:outline-none focus:ring-2 focus:ring-[#C83232] focus:border-transparent
              transition-all duration-200
              ${error
                ? 'border-red-500 bg-red-50'
                : otp[index]
                  ? 'border-[#C83232] bg-[#C83232]/5'
                  : 'border-gray-300 bg-white'
              }
              ${disabled || timeLeft === 0 ? 'opacity-50 cursor-not-allowed' : 'hover:border-[#C83232]/50'}
            `}
            aria-label={`Digit ${index + 1}`}
            autoComplete="off"
          />
        ))}
      </div>

      {/* Error Message */}
      {error && (
        <div className="text-sm text-red-600 text-center">
          {error}
        </div>
      )}

      {/* Timer and Resend */}
      <div className="flex flex-col items-center space-y-3">
        {/* Expiry Timer */}
        <div className={`text-sm font-medium ${timeLeft <= 60 ? 'text-red-600' : 'text-gray-600'}`}>
          {timeLeft > 0 ? (
            <>Code expires in <span className="font-mono">{formatTime(timeLeft)}</span></>
          ) : (
            <span className="text-red-600">Code expired</span>
          )}
        </div>

        {/* Resend Button */}
        <button
          type="button"
          onClick={handleResend}
          disabled={resendTimeLeft > 0 || disabled}
          className={`
            text-sm font-medium
            ${resendTimeLeft > 0 || disabled
              ? 'text-gray-400 cursor-not-allowed'
              : 'text-[#C83232] hover:text-[#C83232]/80 hover:underline'
            }
          `}
        >
          {resendTimeLeft > 0 ? (
            `Resend code in ${resendTimeLeft}s`
          ) : (
            'Resend verification code'
          )}
        </button>
      </div>

      {/* Help Text */}
      <div className="text-xs text-gray-500 text-center max-w-sm">
        Didn't receive the code? Check your {channel === 'sms' ? 'messages' : 'email inbox and spam folder'}.
        For assistance, contact UIF support at <span className="font-semibold">0800 030 007</span>
      </div>
    </div>
  );
}
