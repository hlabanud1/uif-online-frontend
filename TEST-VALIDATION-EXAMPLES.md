# Validation Testing Examples

This document provides test cases and examples for testing the validation utilities.

## SA ID Validation Tests

### Valid SA IDs

```typescript
import { validateSAIDNumber, isValidSAIDNumber } from '@/lib/utils/sa-id-validator';

// Valid SA IDs
const validIDs = [
  '9001015009087', // Male, born 1990-01-01
  '8801235286086', // Female, born 1988-01-23
  '0001010001089', // Male, born 2000-01-01
  '0506245111088', // Female, born 2005-06-24
];

validIDs.forEach(id => {
  const result = validateSAIDNumber(id);
  console.log(`ID: ${id}`);
  console.log(`Valid: ${result.valid}`);
  console.log(`Info:`, result.info);
});
```

### Invalid SA IDs

```typescript
const invalidIDs = [
  '1234567890123', // Invalid checksum
  '123456789012',  // Too short
  '12345678901234', // Too long
  'ABC1234567890', // Contains letters
  '1301015009087', // Invalid month (13)
  '9032015009087', // Invalid day (32)
  '2501015009087', // Future date (2025)
  '1001015009087', // Age < 16 (born 2010)
];

invalidIDs.forEach(id => {
  const result = validateSAIDNumber(id);
  console.log(`ID: ${id}`);
  console.log(`Valid: ${result.valid}`);
  console.log(`Errors:`, result.errors);
});
```

## Email Validation Tests

```typescript
import { isValidEmail } from '@/lib/utils/validators';

// Valid emails
const validEmails = [
  'user@example.com',
  'john.doe@company.co.za',
  'test+tag@domain.com',
  'admin@uif.gov.za',
];

// Invalid emails
const invalidEmails = [
  'invalid',
  '@example.com',
  'user@',
  'user @example.com', // Space
  'user@example', // No TLD
];

validEmails.forEach(email => {
  console.log(`${email}: ${isValidEmail(email)}`); // Should be true
});

invalidEmails.forEach(email => {
  console.log(`${email}: ${isValidEmail(email)}`); // Should be false
});
```

## Phone Validation Tests

```typescript
import { isValidSAPhone, formatSAPhone } from '@/lib/utils/validators';

// Valid SA phone numbers
const validPhones = [
  '0821234567', // Mobile
  '0123456789', // Landline
  '0871234567', // Special rate
];

// Invalid phones
const invalidPhones = [
  '1821234567',  // Doesn't start with 0
  '082123456',   // Too short
  '08212345678', // Too long
  '082-123-4567', // Contains dashes
];

validPhones.forEach(phone => {
  console.log(`${phone}: ${isValidSAPhone(phone)}`);
  console.log(`Formatted: ${formatSAPhone(phone)}`);
});

invalidPhones.forEach(phone => {
  console.log(`${phone}: ${isValidSAPhone(phone)}`); // Should be false
});
```

## Password Validation Tests

```typescript
import { validatePassword } from '@/lib/utils/validators';

// Valid passwords
const validPasswords = [
  'Password123!',
  'MyS3cure@Pass',
  'Test1234#Word',
];

// Invalid passwords
const invalidPasswords = [
  'short',        // Too short
  'nouppercase1!', // No uppercase
  'NOLOWERCASE1!', // No lowercase
  'NoNumbers!',   // No numbers
  'NoSpecial123', // No special chars
];

validPasswords.forEach(pwd => {
  const result = validatePassword(pwd);
  console.log(`Password: ${pwd}`);
  console.log(`Valid: ${result.valid}`);
});

invalidPasswords.forEach(pwd => {
  const result = validatePassword(pwd);
  console.log(`Password: ${pwd}`);
  console.log(`Valid: ${result.valid}`);
  console.log(`Errors:`, result.errors);
});
```

## Business Number Validation Tests

```typescript
import {
  isValidCIPC,
  isValidPAYE,
  isValidUIFReference,
  isValidUIFNumber,
  formatCIPC
} from '@/lib/utils/validators';

// CIPC Numbers
console.log('CIPC 2019/123456/07:', isValidCIPC('2019/123456/07')); // true
console.log('CIPC 2020/654321/08:', isValidCIPC('2020/654321/08')); // true
console.log('CIPC Invalid:', isValidCIPC('2019-123456-07')); // false

// PAYE Numbers
console.log('PAYE 7123456789:', isValidPAYE('7123456789')); // true
console.log('PAYE 8123456789:', isValidPAYE('8123456789')); // false (must start with 7)

// UIF Reference
console.log('UIF Ref U123456789:', isValidUIFReference('U123456789')); // true
console.log('UIF Ref V123456789:', isValidUIFReference('V123456789')); // false

// UIF Number
console.log('UIF Number 1234567890:', isValidUIFNumber('1234567890')); // true
console.log('UIF Number 123456789:', isValidUIFNumber('123456789')); // false (too short)
```

## Device Detection Tests

```typescript
import {
  getDeviceInfo,
  getDeviceDescription,
  isMobileDevice,
  getBrowserName,
  getOSName
} from '@/lib/utils/device';

// Get device info
const deviceInfo = getDeviceInfo();
console.log('Device Info:', deviceInfo);
console.log('Description:', getDeviceDescription());
console.log('Is Mobile:', isMobileDevice());
console.log('Browser:', getBrowserName());
console.log('OS:', getOSName());

// Example output:
// {
//   deviceType: 'Desktop',
//   operatingSystem: 'Mac OS 14.3.0',
//   browser: 'Chrome 122.0.0',
//   userAgent: 'Mozilla/5.0...',
//   deviceName: 'Mac OS 14.3.0 - Chrome 122.0.0'
// }
```

## Login Form Validation Test

```typescript
// Example login form data
const loginData = {
  username: '9001015009087', // Valid SA ID
  password: 'SecurePass123!',
  realm: 'employer',
  captchaId: 'abc123',
  captchaInput: 'ABCD12',
  rememberDevice: true
};

// This would be validated by Zod schema in the login form
// The schema checks:
// - Username is email, SA ID, or phone
// - Password is not empty
// - Realm is one of: backoffice, employer, employee
// - Captcha ID and input are provided
```

## Integration Test Examples

### Test Captcha Service

```typescript
import { captchaService } from '@/services/captcha.service';

async function testCaptcha() {
  try {
    // Generate captcha
    const captcha = await captchaService.generate();
    console.log('Captcha ID:', captcha.captchaId);
    console.log('Image Data (Base64):', captcha.imageData.substring(0, 50) + '...');

    // Validate captcha
    const isValid = await captchaService.validate({
      captchaId: captcha.captchaId,
      userInput: 'ABCD12'
    });
    console.log('Validation result:', isValid);

    // Refresh captcha
    const newCaptcha = await captchaService.refresh(captcha.captchaId);
    console.log('New Captcha ID:', newCaptcha.captchaId);
  } catch (error) {
    console.error('Captcha test failed:', error);
  }
}
```

### Test Device Trust Service

```typescript
import { deviceTrustService } from '@/services/device-trust.service';
import { getDeviceInfo } from '@/lib/utils/device';

async function testDeviceTrust() {
  const deviceInfo = getDeviceInfo();
  const userId = 'user123';

  try {
    // Register device
    const device = await deviceTrustService.register({
      userId,
      ...deviceInfo
    });
    console.log('Registered device:', device);

    // Get trusted devices
    const devices = await deviceTrustService.getTrustedDevices(userId);
    console.log('Trusted devices:', devices);

    // Check if device is trusted
    const isTrusted = await deviceTrustService.isDeviceTrusted(userId, deviceInfo);
    console.log('Is device trusted:', isTrusted);

    // Remove device
    await deviceTrustService.removeTrustedDevice(userId, device.id);
    console.log('Device removed');
  } catch (error) {
    console.error('Device trust test failed:', error);
  }
}
```

## React Component Test Examples

### Test Captcha Component

```tsx
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import Captcha from '@/components/ui/Captcha';

test('Captcha component loads and refreshes', async () => {
  const mockOnChange = jest.fn();

  render(<Captcha onCaptchaChange={mockOnChange} />);

  // Wait for captcha to load
  await waitFor(() => {
    expect(screen.getByAltText('Security code')).toBeInTheDocument();
  });

  // Click refresh button
  const refreshButton = screen.getByTitle('Refresh security code');
  fireEvent.click(refreshButton);

  // Wait for new captcha
  await waitFor(() => {
    expect(mockOnChange).toHaveBeenCalled();
  });
});

test('Captcha audio playback', async () => {
  const mockOnChange = jest.fn();

  render(<Captcha onCaptchaChange={mockOnChange} showAudio={true} />);

  // Wait for captcha to load
  await waitFor(() => {
    expect(screen.getByTitle('Play audio captcha')).toBeInTheDocument();
  });

  // Click audio button
  const audioButton = screen.getByTitle('Play audio captcha');
  fireEvent.click(audioButton);

  // Button should be disabled while playing
  expect(audioButton).toBeDisabled();
});
```

## Browser Console Tests

Open browser console and run:

```javascript
// Test SA ID validation
import { validateSAIDNumber } from './src/lib/utils/sa-id-validator';
validateSAIDNumber('9001015009087');

// Test device detection
import { getDeviceInfo } from './src/lib/utils/device';
getDeviceInfo();

// Test validators
import { isValidEmail, isValidSAPhone } from './src/lib/utils/validators';
isValidEmail('test@example.com');
isValidSAPhone('0821234567');
```

## Quick Test Checklist

### Manual UI Tests

- [ ] Open login page: http://localhost:3000/auth/login
- [ ] Enter valid SA ID: 9001015009087
- [ ] Verify green checkmark appears
- [ ] Verify "Valid SA ID number detected" message
- [ ] Enter invalid SA ID: 1234567890123
- [ ] Verify error message appears
- [ ] Test captcha refresh button
- [ ] Test audio captcha button (if backend running)
- [ ] Test show/hide password
- [ ] Test "Trust this device" checkbox
- [ ] Submit form with valid credentials
- [ ] Verify device info displays in left panel

### Backend Integration Tests

- [ ] Start Spring Boot backend on port 8055
- [ ] Start Next.js frontend on port 3000
- [ ] Test captcha generation endpoint
- [ ] Test captcha validation endpoint
- [ ] Test device trust registration
- [ ] Test login flow end-to-end
- [ ] Check browser network tab for API calls
- [ ] Verify CORS headers
- [ ] Check console for errors

## Common Issues & Solutions

### Issue: Captcha not loading
**Solution:** Ensure backend is running on correct port (8055)

### Issue: Device detection shows "Unknown"
**Solution:** Check user agent is being sent correctly

### Issue: SA ID validation fails for valid ID
**Solution:** Verify Luhn algorithm implementation matches backend

### Issue: CORS error on API calls
**Solution:** Add frontend origin to backend CORS configuration

### Issue: Audio captcha doesn't play
**Solution:** Check browser Audio API support and HTTPS requirement

---

**All tests should pass before deploying to production!**
