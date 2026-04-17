/**
 * Comprehensive validation utilities matching backend validation rules
 * Based on: ValidationConstants.java
 */

import { validateSAIDNumber } from './sa-id-validator';

// ==============================================================================
// Regex Patterns (Matching Backend ValidationConstants.java)
// ==============================================================================

/**
 * South African ID Number: exactly 13 digits
 */
export const SA_ID_PATTERN = /^[0-9]{13}$/;

/**
 * Passport number: alphanumeric, 6-9 characters
 */
export const PASSPORT_PATTERN = /^[A-Z0-9]{6,9}$/;

/**
 * South African phone: 10 digits starting with 0
 */
export const SA_PHONE_PATTERN = /^0[0-9]{9}$/;

/**
 * Email pattern (matching backend)
 */
export const EMAIL_PATTERN = /^[A-Za-z0-9+_.-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

/**
 * Gender: M or F
 */
export const GENDER_PATTERN = /^[MF]$/;

/**
 * CIPC registration number: 2019/123456/07
 */
export const CIPC_PATTERN = /^[0-9]{4}\/[0-9]{6}\/[0-9]{2}$/;

/**
 * PAYE reference: starts with 7, total 10 digits
 */
export const PAYE_PATTERN = /^7[0-9]{9}$/;

/**
 * Postal code: 4 digits
 */
export const POSTAL_CODE_PATTERN = /^[0-9]{4}$/;

/**
 * UIF Reference: U followed by 9 digits
 */
export const UIF_REFERENCE_PATTERN = /^U[0-9]{9}$/;

/**
 * SDL Number: L followed by 9 digits
 */
export const SDL_NUMBER_PATTERN = /^L[0-9]{9}$/;

/**
 * UIF Number: 10 digits
 */
export const UIF_NUMBER_PATTERN = /^[0-9]{10}$/;

/**
 * Bank account: 8-11 digits
 */
export const BANK_ACCOUNT_PATTERN = /^[0-9]{8,11}$/;

/**
 * Branch code: 6 digits
 */
export const BRANCH_CODE_PATTERN = /^[0-9]{6}$/;

/**
 * Tax number: 10 digits
 */
export const TAX_NUMBER_PATTERN = /^[0-9]{10}$/;

// ==============================================================================
// Password Validation (Common Security Requirements)
// ==============================================================================

/**
 * Password requirements:
 * - Minimum 8 characters
 * - At least one uppercase letter
 * - At least one lowercase letter
 * - At least one number
 * - At least one special character
 */
export const PASSWORD_MIN_LENGTH = 8;
export const PASSWORD_UPPERCASE_PATTERN = /[A-Z]/;
export const PASSWORD_LOWERCASE_PATTERN = /[a-z]/;
export const PASSWORD_NUMBER_PATTERN = /[0-9]/;
export const PASSWORD_SPECIAL_PATTERN = /[!@#$%^&*(),.?":{}|<>]/;

// ==============================================================================
// Validation Functions
// ==============================================================================

/**
 * Validate email address
 */
export function isValidEmail(email: string): boolean {
  if (!email) return false;
  return EMAIL_PATTERN.test(email.trim());
}

/**
 * Validate South African phone number
 */
export function isValidSAPhone(phone: string): boolean {
  if (!phone) return false;
  const cleaned = phone.replace(/\s/g, '');
  return SA_PHONE_PATTERN.test(cleaned);
}

/**
 * Validate South African ID number (with Luhn check)
 */
export function isValidSAID(idNumber: string): boolean {
  const result = validateSAIDNumber(idNumber);
  return result.valid;
}

/**
 * Validate passport number
 */
export function isValidPassport(passport: string): boolean {
  if (!passport) return false;
  return PASSPORT_PATTERN.test(passport.toUpperCase());
}

/**
 * Validate gender code
 */
export function isValidGender(gender: string): boolean {
  if (!gender) return false;
  return GENDER_PATTERN.test(gender.toUpperCase());
}

/**
 * Validate CIPC registration number
 */
export function isValidCIPC(cipc: string): boolean {
  if (!cipc) return false;
  return CIPC_PATTERN.test(cipc);
}

/**
 * Validate PAYE reference number
 */
export function isValidPAYE(paye: string): boolean {
  if (!paye) return false;
  return PAYE_PATTERN.test(paye);
}

/**
 * Validate postal code
 */
export function isValidPostalCode(postalCode: string): boolean {
  if (!postalCode) return false;
  return POSTAL_CODE_PATTERN.test(postalCode);
}

/**
 * Validate UIF reference number
 */
export function isValidUIFReference(uifRef: string): boolean {
  if (!uifRef) return false;
  return UIF_REFERENCE_PATTERN.test(uifRef);
}

/**
 * Validate SDL number
 */
export function isValidSDLNumber(sdl: string): boolean {
  if (!sdl) return false;
  return SDL_NUMBER_PATTERN.test(sdl);
}

/**
 * Validate UIF number
 */
export function isValidUIFNumber(uifNumber: string): boolean {
  if (!uifNumber) return false;
  return UIF_NUMBER_PATTERN.test(uifNumber);
}

/**
 * Validate bank account number
 */
export function isValidBankAccount(account: string): boolean {
  if (!account) return false;
  return BANK_ACCOUNT_PATTERN.test(account);
}

/**
 * Validate branch code
 */
export function isValidBranchCode(branchCode: string): boolean {
  if (!branchCode) return false;
  return BRANCH_CODE_PATTERN.test(branchCode);
}

/**
 * Validate tax number
 */
export function isValidTaxNumber(taxNumber: string): boolean {
  if (!taxNumber) return false;
  return TAX_NUMBER_PATTERN.test(taxNumber);
}

/**
 * Validate password strength
 */
export interface PasswordValidationResult {
  valid: boolean;
  errors: string[];
}

export function validatePassword(password: string): PasswordValidationResult {
  const errors: string[] = [];

  if (!password) {
    errors.push('Password is required');
    return { valid: false, errors };
  }

  if (password.length < PASSWORD_MIN_LENGTH) {
    errors.push(`Password must be at least ${PASSWORD_MIN_LENGTH} characters`);
  }

  if (!PASSWORD_UPPERCASE_PATTERN.test(password)) {
    errors.push('Password must contain at least one uppercase letter');
  }

  if (!PASSWORD_LOWERCASE_PATTERN.test(password)) {
    errors.push('Password must contain at least one lowercase letter');
  }

  if (!PASSWORD_NUMBER_PATTERN.test(password)) {
    errors.push('Password must contain at least one number');
  }

  if (!PASSWORD_SPECIAL_PATTERN.test(password)) {
    errors.push('Password must contain at least one special character (!@#$%^&*(),.?":{}|<>)');
  }

  return {
    valid: errors.length === 0,
    errors
  };
}

// ==============================================================================
// Format Functions
// ==============================================================================

/**
 * Format phone number: 082 123 4567
 */
export function formatSAPhone(phone: string): string {
  const cleaned = phone.replace(/\s/g, '');
  if (!SA_PHONE_PATTERN.test(cleaned)) return phone;

  return `${cleaned.substring(0, 3)} ${cleaned.substring(3, 6)} ${cleaned.substring(6)}`;
}

/**
 * Format CIPC number: 2019/123456/07
 */
export function formatCIPC(cipc: string): string {
  const cleaned = cipc.replace(/\//g, '');
  if (cleaned.length !== 14) return cipc;

  return `${cleaned.substring(0, 4)}/${cleaned.substring(4, 10)}/${cleaned.substring(10)}`;
}

/**
 * Format postal code: 0001
 */
export function formatPostalCode(postalCode: string): string {
  return postalCode.padStart(4, '0');
}

// ==============================================================================
// Error Messages (Matching Backend message keys)
// ==============================================================================

export const VALIDATION_MESSAGES = {
  INVALID_SA_ID: 'Invalid South African ID number',
  INVALID_PASSPORT: 'Invalid passport number',
  INVALID_PHONE: 'Invalid phone number',
  INVALID_EMAIL: 'Invalid email address',
  INVALID_GENDER: 'Invalid gender (M or F)',
  INVALID_CIPC: 'Invalid CIPC registration number',
  INVALID_PAYE: 'Invalid PAYE reference number',
  INVALID_POSTAL_CODE: 'Invalid postal code',
  INVALID_UIF_REFERENCE: 'Invalid UIF reference number',
  INVALID_SDL_NUMBER: 'Invalid SDL number',
  INVALID_UIF_NUMBER: 'Invalid UIF number',
  INVALID_BANK_ACCOUNT: 'Invalid bank account number',
  INVALID_BRANCH_CODE: 'Invalid branch code',
  INVALID_TAX_NUMBER: 'Invalid tax number',
  INVALID_PASSWORD: 'Password does not meet security requirements',
};

// ==============================================================================
// Constants (Matching Backend)
// ==============================================================================

export const MINIMUM_WORKING_AGE = 15;
export const MINIMUM_HOURS_WORKED_PER_MONTH = 24;
export const NATIONAL_MINIMUM_WAGE_HOURLY = 27.58;
export const NATIONAL_MINIMUM_WAGE_MONTHLY = 4412.80;

export const FIELD_LENGTHS = {
  SA_ID: 13,
  PASSPORT: { MIN: 6, MAX: 9 },
  PHONE: 10,
  CIPC: 14, // Without slashes
  PAYE: 10,
  POSTAL_CODE: 4,
  UIF_REFERENCE: 10,
  SDL_NUMBER: 10,
  UIF_NUMBER: 10,
  BANK_ACCOUNT: { MIN: 8, MAX: 11 },
  BRANCH_CODE: 6,
  TAX_NUMBER: 10,
};
