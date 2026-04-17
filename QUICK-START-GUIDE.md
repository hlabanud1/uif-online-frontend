# Quick Start Guide - Production Features

This guide helps you quickly test and verify the new production features.

---

## 1. Installation (2 minutes)

```bash
cd /Users/dhlabanu/Development/Afrinova-Digital/Projects/uif-online-frontend

# Install dependencies (ua-parser-js already installed)
npm install

# Verify TypeScript compilation
npm run type-check

# Build to verify no errors
npm run build
```

**Expected Result:** ✅ No TypeScript errors, build succeeds

---

## 2. Start the Application (1 minute)

### Start Backend (Terminal 1)
```bash
cd /Users/dhlabanu/Development/Afrinova-Digital/Projects/uif-online-backend
./start.sh
```

**Wait for:** "Started UifOnlineApplication" message

### Start Frontend (Terminal 2)
```bash
cd /Users/dhlabanu/Development/Afrinova-Digital/Projects/uif-online-frontend
npm run dev
```

**Wait for:** "Ready on http://localhost:3000"

---

## 3. Test the Login Page (5 minutes)

### Open Browser
Navigate to: http://localhost:3000/auth/login

### Test 1: SA ID Validation ✅

1. Click in the Username field
2. Type: `9001015009087` (valid SA ID)
3. **Expected:** Green checkmark appears, message "Valid SA ID number detected"

4. Clear the field
5. Type: `1234567890123` (invalid checksum)
6. **Expected:** Red error message "Invalid ID number (checksum failed)"

### Test 2: Email Validation ✅

1. Type: `test@example.com`
2. **Expected:** Green checkmark, label shows "Email"

3. Type: `invalid-email`
4. **Expected:** Error message

### Test 3: Phone Validation ✅

1. Type: `0821234567` (valid SA phone)
2. **Expected:** Green checkmark, label shows "Phone"

3. Type: `1821234567` (doesn't start with 0)
4. **Expected:** Error message

### Test 4: Captcha ✅

1. **Visual Captcha:**
   - Captcha image should load automatically
   - Shows Base64 image with security code

2. **Refresh Button:**
   - Click the circular arrow button
   - **Expected:** New captcha loads, spinner animation

3. **Audio Captcha:**
   - Click the speaker icon
   - **Expected:** Audio plays (if backend supports it)

4. **Input:**
   - Type the captcha characters
   - **Expected:** Auto-converts to uppercase

### Test 5: Password Show/Hide ✅

1. Type a password
2. Click the eye icon
3. **Expected:** Password becomes visible

4. Click again
5. **Expected:** Password becomes hidden

### Test 6: Device Info ✅

1. Look at the left side panel (desktop view)
2. **Expected:** Shows "Current Device: [OS] - [Browser]"
3. Example: "Mac OS 14.3.0 - Chrome 122.0.0"

### Test 7: Trust This Device ✅

1. Check the "Trust this device" checkbox
2. **Expected:** Checkbox is checked

### Test 8: Complete Login ✅

1. Fill all fields:
   - **Portal:** Backoffice Portal
   - **Username:** `9001015009087`
   - **Password:** `SecurePass123!`
   - **Captcha:** Enter the displayed code
   - **Trust device:** Checked

2. Click "Sign In"
3. **Expected:**
   - Loading spinner appears
   - Button becomes disabled
   - Success message (if credentials valid)
   - Redirect to dashboard

---

## 4. Console Testing (2 minutes)

Open browser console (F12) and test utilities:

### Test Device Detection
```javascript
// Copy-paste this in browser console
import('/src/lib/utils/device').then(m => {
  const info = m.getDeviceInfo();
  console.log('Device Info:', info);
  console.log('Is Mobile:', m.isMobileDevice());
  console.log('Browser:', m.getBrowserName());
  console.log('OS:', m.getOSName());
});
```

### Test SA ID Validation
```javascript
import('/src/lib/utils/sa-id-validator').then(m => {
  const valid = m.validateSAIDNumber('9001015009087');
  console.log('Valid SA ID:', valid);

  const invalid = m.validateSAIDNumber('1234567890123');
  console.log('Invalid SA ID:', invalid);
});
```

### Test Validators
```javascript
import('/src/lib/utils/validators').then(m => {
  console.log('Email valid:', m.isValidEmail('test@example.com'));
  console.log('Phone valid:', m.isValidSAPhone('0821234567'));
  console.log('CIPC valid:', m.isValidCIPC('2019/123456/07'));

  const pwd = m.validatePassword('SecurePass123!');
  console.log('Password validation:', pwd);
});
```

---

## 5. Network Testing (2 minutes)

### Check API Calls

1. Open browser DevTools (F12)
2. Go to Network tab
3. Fill login form and submit
4. **Expected API calls:**
   - `GET /captcha/generate` - Captcha generation
   - `POST /captcha/validate` - Captcha validation
   - `POST /devices/trust` - Device registration (if checkbox checked)
   - `POST /auth/login` - Authentication

### Verify Request Headers
```
Authorization: Bearer [token]
Content-Type: application/json
X-Request-ID: [timestamp]-[random]
```

### Verify CORS Headers (Response)
```
Access-Control-Allow-Origin: http://localhost:3000
Access-Control-Allow-Methods: GET, POST, PUT, DELETE
```

---

## 6. Validation Examples

### Valid Test Data

#### SA IDs (Valid)
- `9001015009087` - Male, born 1990-01-01, age 36
- `8801235286086` - Female, born 1988-01-23, age 38
- `0001010001089` - Male, born 2000-01-01, age 26
- `0506245111088` - Female, born 2005-06-24, age 20

#### Emails (Valid)
- `test@example.com`
- `user@uif.gov.za`
- `admin+tag@company.co.za`

#### Phones (Valid)
- `0821234567` - Mobile
- `0123456789` - Landline
- `0871234567` - Special rate

#### Passwords (Valid)
- `Password123!`
- `MyS3cure@Pass`
- `Test1234#Word`

### Invalid Test Data

#### SA IDs (Invalid)
- `1234567890123` - Invalid checksum
- `123456789012` - Too short
- `1301015009087` - Invalid month (13)
- `9032015009087` - Invalid day (32)
- `1001015009087` - Age < 16 (born 2010)

#### Emails (Invalid)
- `invalid` - No @ symbol
- `@example.com` - No local part
- `user@` - No domain
- `user@example` - No TLD

#### Phones (Invalid)
- `1821234567` - Doesn't start with 0
- `082123456` - Too short
- `08212345678` - Too long

#### Passwords (Invalid)
- `short` - Too short (<8 chars)
- `nouppercase1!` - No uppercase
- `NOLOWERCASE1!` - No lowercase
- `NoNumbers!` - No numbers
- `NoSpecial123` - No special chars

---

## 7. Common Issues & Quick Fixes

### Issue: Captcha not loading
**Fix:** Ensure backend is running on port 8055
```bash
curl http://localhost:8055/uif-online/captcha/generate
```

### Issue: CORS error
**Fix:** Check backend CORS configuration
```java
@CrossOrigin(origins = "http://localhost:3000")
```

### Issue: Device info shows "Unknown"
**Fix:** Check browser console for errors, verify ua-parser-js is installed

### Issue: TypeScript errors
**Fix:**
```bash
npm run type-check
npm install --save-dev @types/ua-parser-js
```

### Issue: Build fails
**Fix:**
```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

---

## 8. File Locations Quick Reference

### Utilities
- Device Detection: `src/lib/utils/device.ts`
- SA ID Validation: `src/lib/utils/sa-id-validator.ts`
- Validators: `src/lib/utils/validators.ts`

### Services
- Captcha: `src/services/captcha.service.ts`
- Device Trust: `src/services/device-trust.service.ts`

### Components
- Captcha UI: `src/components/ui/Captcha.tsx`

### Pages
- Login: `src/app/(auth)/login/page.tsx`

### Documentation
- Implementation Guide: `PRODUCTION-FEATURES-IMPLEMENTATION.md`
- Test Examples: `TEST-VALIDATION-EXAMPLES.md`
- Summary: `IMPLEMENTATION-SUMMARY.md`
- This Guide: `QUICK-START-GUIDE.md`

---

## 9. Import Examples

### Using Device Detection
```typescript
import { getDeviceInfo, isMobileDevice } from '@/lib/utils/device';

const deviceInfo = getDeviceInfo();
const isMobile = isMobileDevice();
```

### Using SA ID Validation
```typescript
import { validateSAIDNumber, isValidSAIDNumber } from '@/lib/utils/sa-id-validator';

const result = validateSAIDNumber('9001015009087');
if (result.valid) {
  console.log('Gender:', result.info?.gender);
  console.log('DOB:', result.info?.dateOfBirth);
}
```

### Using Validators
```typescript
import { isValidEmail, isValidSAPhone, validatePassword } from '@/lib/utils/validators';

const emailValid = isValidEmail('test@example.com');
const phoneValid = isValidSAPhone('0821234567');
const pwdResult = validatePassword('SecurePass123!');
```

### Using Captcha Service
```typescript
import { captchaService } from '@/services/captcha.service';

const captcha = await captchaService.generate();
const isValid = await captchaService.validate({
  captchaId: captcha.captchaId,
  userInput: 'ABCD12'
});
```

### Using Device Trust Service
```typescript
import { deviceTrustService } from '@/services/device-trust.service';
import { getDeviceInfo } from '@/lib/utils/device';

const deviceInfo = getDeviceInfo();
const device = await deviceTrustService.register({
  userId: 'user123',
  ...deviceInfo
});
```

---

## 10. Production Checklist

Before deploying to production:

- [ ] All tests pass
- [ ] TypeScript compilation succeeds
- [ ] Build completes without errors
- [ ] Backend API endpoints tested
- [ ] CORS configured correctly
- [ ] Environment variables set
- [ ] SSL certificate installed (HTTPS)
- [ ] Security headers configured
- [ ] Error logging enabled
- [ ] Performance monitoring enabled
- [ ] User acceptance testing completed
- [ ] Accessibility testing completed
- [ ] Cross-browser testing completed
- [ ] Mobile responsiveness verified
- [ ] Documentation updated

---

## Need Help?

### Documentation
- Full Implementation Guide: `PRODUCTION-FEATURES-IMPLEMENTATION.md`
- Test Examples: `TEST-VALIDATION-EXAMPLES.md`
- Complete Summary: `IMPLEMENTATION-SUMMARY.md`

### Backend Integration
- Backend repo: `/Users/dhlabanu/Development/Afrinova-Digital/Projects/uif-online-backend`
- Backend docs: `uif-online-backend/CLAUDE.md`
- Validation constants: `src/main/java/za/co/uif/online/infrastructure/validation/constant/ValidationConstants.java`

### Support
- UIF Helpdesk: 0800 030 007
- Email: support@uif.gov.za

---

**Ready to deploy!** 🚀

**Total setup time:** ~10 minutes
**Total test time:** ~10 minutes
**Total:** ~20 minutes to verify everything works
