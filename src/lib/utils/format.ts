import { format, formatDistance, parseISO } from 'date-fns';

/**
 * Format date to readable string
 */
export function formatDate(date: string | Date, formatStr = 'dd MMM yyyy'): string {
  try {
    const dateObj = typeof date === 'string' ? parseISO(date) : date;
    return format(dateObj, formatStr);
  } catch {
    return 'Invalid date';
  }
}

/**
 * Format datetime to readable string
 */
export function formatDateTime(date: string | Date, formatStr = 'dd MMM yyyy HH:mm'): string {
  try {
    const dateObj = typeof date === 'string' ? parseISO(date) : date;
    return format(dateObj, formatStr);
  } catch {
    return 'Invalid date';
  }
}

/**
 * Format date as relative time (e.g., "2 hours ago")
 */
export function formatRelativeTime(date: string | Date): string {
  try {
    const dateObj = typeof date === 'string' ? parseISO(date) : date;
    return formatDistance(dateObj, new Date(), { addSuffix: true });
  } catch {
    return 'Invalid date';
  }
}

/**
 * Format number as currency (ZAR)
 */
export function formatCurrency(amount: number, currency = 'ZAR'): string {
  return new Intl.NumberFormat('en-ZA', {
    style: 'currency',
    currency,
  }).format(amount);
}

/**
 * Format number with thousands separator
 */
export function formatNumber(num: number): string {
  return new Intl.NumberFormat('en-ZA').format(num);
}

/**
 * Format file size
 */
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes';

  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
}

/**
 * Format UIF number (add hyphens)
 */
export function formatUifNumber(uifNumber: string): string {
  // Remove any existing hyphens
  const clean = uifNumber.replace(/-/g, '');

  // Format as XXX-XXX-XXXX
  if (clean.length === 10) {
    return `${clean.slice(0, 3)}-${clean.slice(3, 6)}-${clean.slice(6)}`;
  }

  return uifNumber;
}

/**
 * Format ID number (add spaces)
 */
export function formatIdNumber(idNumber: string): string {
  // Remove any existing spaces
  const clean = idNumber.replace(/\s/g, '');

  // Format as XXXXXX XXXX XX X
  if (clean.length === 13) {
    return `${clean.slice(0, 6)} ${clean.slice(6, 10)} ${clean.slice(10, 12)} ${clean.slice(12)}`;
  }

  return idNumber;
}

/**
 * Format phone number
 */
export function formatPhoneNumber(phone: string): string {
  // Remove any non-numeric characters
  const clean = phone.replace(/\D/g, '');

  // Format as (XXX) XXX-XXXX or +27 XX XXX XXXX
  if (clean.length === 10) {
    return `(${clean.slice(0, 3)}) ${clean.slice(3, 6)}-${clean.slice(6)}`;
  } else if (clean.length === 11 && clean.startsWith('27')) {
    return `+${clean.slice(0, 2)} ${clean.slice(2, 4)} ${clean.slice(4, 7)} ${clean.slice(7)}`;
  }

  return phone;
}

/**
 * Truncate text
 */
export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + '...';
}

/**
 * Capitalize first letter
 */
export function capitalize(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
}

/**
 * Convert enum value to readable text
 */
export function enumToText(enumValue: string): string {
  return enumValue
    .split('_')
    .map(word => capitalize(word))
    .join(' ');
}
