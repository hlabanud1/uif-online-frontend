import { z } from 'zod';

/**
 * Validate South African ID number
 */
export function validateSAIdNumber(idNumber: string): boolean {
  // Remove spaces
  const clean = idNumber.replace(/\s/g, '');

  // Check length
  if (clean.length !== 13) return false;

  // Check if all digits
  if (!/^\d+$/.test(clean)) return false;

  // Validate date of birth
  const year = parseInt(clean.substring(0, 2), 10);
  const month = parseInt(clean.substring(2, 4), 10);
  const day = parseInt(clean.substring(4, 6), 10);

  if (month < 1 || month > 12) return false;
  if (day < 1 || day > 31) return false;

  // Validate checksum (Luhn algorithm)
  let sum = 0;
  for (let i = 0; i < 12; i++) {
    let digit = parseInt(clean.charAt(i), 10);
    if (i % 2 === 1) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
  }

  const checksum = (10 - (sum % 10)) % 10;
  return checksum === parseInt(clean.charAt(12), 10);
}

/**
 * Validate UIF reference number
 */
export function validateUifNumber(uifNumber: string): boolean {
  const clean = uifNumber.replace(/-/g, '');
  return /^\d{10}$/.test(clean);
}

/**
 * Validate South African company registration number
 */
export function validateCompanyNumber(regNumber: string): boolean {
  // CK/CC followed by year and number
  return /^(CK|CC)\d{4}\/\d{4,}$/.test(regNumber.toUpperCase());
}

/**
 * Validate email
 */
export function validateEmail(email: string): boolean {
  return z.string().email().safeParse(email).success;
}

/**
 * Validate phone number (SA format)
 */
export function validatePhoneNumber(phone: string): boolean {
  const clean = phone.replace(/\D/g, '');
  return /^(0|27)\d{9}$/.test(clean);
}

/**
 * Validate file type
 */
export function validateFileType(file: File, allowedTypes: string[]): boolean {
  const fileExtension = '.' + file.name.split('.').pop()?.toLowerCase();
  return allowedTypes.includes(fileExtension);
}

/**
 * Validate file size
 */
export function validateFileSize(file: File, maxSize: number): boolean {
  return file.size <= maxSize;
}

/**
 * Common validation schemas
 */
export const validationSchemas = {
  email: z.string().email('Invalid email address'),

  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
    .regex(/[0-9]/, 'Password must contain at least one number')
    .regex(/[^A-Za-z0-9]/, 'Password must contain at least one special character'),

  idNumber: z
    .string()
    .refine(validateSAIdNumber, 'Invalid South African ID number'),

  uifNumber: z
    .string()
    .refine(validateUifNumber, 'Invalid UIF reference number'),

  phoneNumber: z
    .string()
    .refine(validatePhoneNumber, 'Invalid phone number'),

  required: z.string().min(1, 'This field is required'),

  optionalString: z.string().optional(),

  number: z.number(),

  positiveNumber: z.number().positive('Must be a positive number'),

  date: z.string().refine((val) => !isNaN(Date.parse(val)), 'Invalid date'),
};
