/**
 * South African ID Number Validator
 *
 * Validates South African ID Number using Luhn algorithm
 * Format: YYMMDD SSSS C A Z
 * - YYMMDD: Date of birth
 * - SSSS: Sequence number (gender: 0000-4999 = female, 5000-9999 = male)
 * - C: Citizenship (0 = SA citizen, 1 = permanent resident)
 * - A: Usually 8 or 9
 * - Z: Checksum digit (Luhn algorithm)
 */

export interface SAIDValidationResult {
  valid: boolean;
  errors: string[];
  info?: {
    dateOfBirth: string;
    gender: 'Male' | 'Female';
    citizenship: 'SA Citizen' | 'Permanent Resident';
    age: number;
  };
}

/**
 * Validates South African ID Number
 *
 * @param idNumber - The SA ID number to validate
 * @returns Validation result with errors and extracted info
 */
export function validateSAIDNumber(idNumber: string): SAIDValidationResult {
  const errors: string[] = [];

  // Basic format validation
  if (!idNumber) {
    errors.push('ID number is required');
    return { valid: false, errors };
  }

  const cleaned = idNumber.replace(/\s/g, '');

  if (cleaned.length !== 13) {
    errors.push('ID number must be exactly 13 digits');
    return { valid: false, errors };
  }

  if (!/^\d{13}$/.test(cleaned)) {
    errors.push('ID number must contain only digits');
    return { valid: false, errors };
  }

  // Extract components
  const year = cleaned.substring(0, 2);
  const month = cleaned.substring(2, 4);
  const day = cleaned.substring(4, 6);
  const genderCode = parseInt(cleaned.substring(6, 10));
  const citizenshipCode = cleaned.substring(10, 11);

  // Validate date of birth
  const monthNum = parseInt(month);
  const dayNum = parseInt(day);

  if (monthNum < 1 || monthNum > 12) {
    errors.push('Invalid month in ID number');
  }

  if (dayNum < 1 || dayNum > 31) {
    errors.push('Invalid day in ID number');
  }

  // Determine century
  const currentYear = new Date().getFullYear() % 100;
  const century = parseInt(year) <= currentYear ? '20' : '19';
  const fullYear = `${century}${year}`;

  // Validate date exists
  const date = new Date(`${fullYear}-${month}-${day}`);
  if (isNaN(date.getTime())) {
    errors.push('Invalid date of birth in ID number');
  }

  // Future date check
  if (date > new Date()) {
    errors.push('Date of birth cannot be in the future');
  }

  // Age validation (must be at least 16 for employment)
  const age = new Date().getFullYear() - parseInt(fullYear);
  if (age < 16) {
    errors.push('Person must be at least 16 years old');
  }

  // Maximum age validation (reasonable upper limit)
  if (age > 120) {
    errors.push('Invalid date of birth (age exceeds reasonable limit)');
  }

  // Luhn algorithm checksum validation
  const luhnCheck = calculateLuhnChecksum(cleaned);
  if (!luhnCheck) {
    errors.push('Invalid ID number (checksum failed)');
  }

  if (errors.length > 0) {
    return { valid: false, errors };
  }

  // Extract info
  const gender = genderCode < 5000 ? 'Female' : 'Male';
  const citizenship = citizenshipCode === '0' ? 'SA Citizen' : 'Permanent Resident';
  const dateOfBirth = `${fullYear}-${month}-${day}`;

  return {
    valid: true,
    errors: [],
    info: {
      dateOfBirth,
      gender,
      citizenship,
      age
    }
  };
}

/**
 * Luhn algorithm checksum calculation (SA ID variant)
 *
 * IMPORTANT: SA IDs use a different Luhn variant than credit cards!
 * - Processes ALL digits including the checksum
 * - Checks if sum % 10 === 0 (instead of calculating expected checksum)
 *
 * @param idNumber - The 13-digit ID number
 * @returns true if checksum is valid, false otherwise
 */
function calculateLuhnChecksum(idNumber: string): boolean {
  const digits = idNumber.split('').map(Number);
  let sum = 0;
  let alternate = false;

  // Process ALL digits from right to left (including checksum)
  for (let i = digits.length - 1; i >= 0; i--) {
    let digit = digits[i];

    // Double every second digit (starting from second-to-last)
    if (alternate) {
      digit *= 2;
      // If result is > 9, subtract 9
      if (digit > 9) {
        digit -= 9;
      }
    }

    sum += digit;
    alternate = !alternate;
  }

  // For SA IDs, the sum must be divisible by 10
  return sum % 10 === 0;
}

/**
 * Format SA ID number with spaces: YYMMDD SSSS C A Z
 *
 * @param idNumber - The unformatted ID number
 * @returns Formatted ID number with spaces
 */
export function formatSAIDNumber(idNumber: string): string {
  const cleaned = idNumber.replace(/\s/g, '');
  if (cleaned.length !== 13) return idNumber;

  return `${cleaned.substring(0, 6)} ${cleaned.substring(6, 10)} ${cleaned.substring(10, 11)} ${cleaned.substring(11, 12)} ${cleaned.substring(12, 13)}`;
}

/**
 * Extract date of birth from SA ID number
 *
 * @param idNumber - The SA ID number
 * @returns Date of birth as ISO string or null if invalid
 */
export function extractDateOfBirth(idNumber: string): string | null {
  const result = validateSAIDNumber(idNumber);
  return result.info?.dateOfBirth || null;
}

/**
 * Extract gender from SA ID number
 *
 * @param idNumber - The SA ID number
 * @returns Gender ('Male' or 'Female') or null if invalid
 */
export function extractGender(idNumber: string): 'Male' | 'Female' | null {
  const result = validateSAIDNumber(idNumber);
  return result.info?.gender || null;
}

/**
 * Extract citizenship status from SA ID number
 *
 * @param idNumber - The SA ID number
 * @returns Citizenship status or null if invalid
 */
export function extractCitizenship(idNumber: string): 'SA Citizen' | 'Permanent Resident' | null {
  const result = validateSAIDNumber(idNumber);
  return result.info?.citizenship || null;
}

/**
 * Quick validation - just returns boolean
 *
 * @param idNumber - The SA ID number
 * @returns true if valid, false otherwise
 */
export function isValidSAIDNumber(idNumber: string): boolean {
  return validateSAIDNumber(idNumber).valid;
}
