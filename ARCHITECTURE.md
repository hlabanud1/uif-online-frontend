# UIF Online Frontend - Production-Grade Architecture

**Version:** 2.0.0
**Last Updated:** April 15, 2026
**Status:** Production-Ready

---

## 🏗️ Architecture Overview

This document describes the **enterprise-grade, production-ready** architecture for the UIF Online frontend application built with Next.js 14.

### Design Principles

1. **Feature-First** - Domain-driven design with feature-based modules
2. **Type Safety** - Strict TypeScript with comprehensive type coverage
3. **Performance** - Code splitting, lazy loading, optimized bundles
4. **Security** - CSP headers, XSS protection, secure authentication
5. **Testability** - Comprehensive test coverage with Jest + Playwright
6. **Maintainability** - Clear separation of concerns, consistent patterns
7. **Scalability** - Modular architecture supporting team growth
8. **Accessibility** - WCAG 2.1 AA compliance

---

## 📁 Folder Structure (Feature-Based)

```
uif-online-frontend/
│
├── src/
│   ├── features/                    # Feature modules (domain-driven)
│   │   ├── auth/                   # Authentication & authorization
│   │   │   ├── components/         # Auth-specific UI components
│   │   │   │   ├── LoginForm.tsx
│   │   │   │   ├── RegisterForm.tsx
│   │   │   │   ├── ForgotPasswordForm.tsx
│   │   │   │   └── OTPVerification.tsx
│   │   │   ├── hooks/              # Auth-specific React hooks
│   │   │   │   ├── useLogin.ts
│   │   │   │   ├── useAuth.ts
│   │   │   │   └── useDeviceTrust.ts
│   │   │   ├── services/           # Auth API service layer
│   │   │   │   ├── auth.service.ts
│   │   │   │   ├── captcha.service.ts
│   │   │   │   └── device-trust.service.ts
│   │   │   ├── types/              # Auth TypeScript types
│   │   │   │   ├── auth.types.ts
│   │   │   │   └── session.types.ts
│   │   │   ├── utils/              # Auth utilities
│   │   │   │   ├── token.utils.ts
│   │   │   │   └── device.utils.ts
│   │   │   ├── schemas/            # Zod validation schemas
│   │   │   │   ├── login.schema.ts
│   │   │   │   └── register.schema.ts
│   │   │   └── index.ts            # Public API exports
│   │   │
│   │   ├── backoffice/             # Backoffice staff portal
│   │   │   ├── dashboard/          # Dashboard feature
│   │   │   │   ├── components/
│   │   │   │   ├── hooks/
│   │   │   │   ├── services/
│   │   │   │   └── index.ts
│   │   │   ├── work-queues/        # Work queue management
│   │   │   │   ├── components/
│   │   │   │   ├── hooks/
│   │   │   │   ├── services/
│   │   │   │   └── index.ts
│   │   │   ├── cases/              # Case management
│   │   │   ├── verification/       # Document verification
│   │   │   ├── reports/            # Reporting
│   │   │   ├── fraud/              # Fraud detection
│   │   │   ├── communications/     # Email/SMS
│   │   │   ├── users/              # User management
│   │   │   └── index.ts
│   │   │
│   │   ├── employer/               # Employer portal
│   │   │   ├── registration/       # Employer registration
│   │   │   ├── employees/          # Employee management
│   │   │   ├── declarations/       # EDEC submissions
│   │   │   ├── profile/            # Employer profile
│   │   │   └── index.ts
│   │   │
│   │   └── employee/               # Employee portal
│   │       ├── claims/             # Claim submissions
│   │       ├── profile/            # Employee profile
│   │       └── index.ts
│   │
│   ├── shared/                     # Shared across all features
│   │   ├── components/            # Shared UI components
│   │   │   ├── ui/                # Base UI primitives
│   │   │   │   ├── Button.tsx
│   │   │   │   ├── Input.tsx
│   │   │   │   ├── Select.tsx
│   │   │   │   ├── Card.tsx
│   │   │   │   ├── Badge.tsx
│   │   │   │   ├── Table.tsx
│   │   │   │   ├── Modal.tsx
│   │   │   │   └── Spinner.tsx
│   │   │   ├── forms/             # Form components
│   │   │   │   ├── FormField.tsx
│   │   │   │   ├── FormError.tsx
│   │   │   │   └── FormLabel.tsx
│   │   │   ├── layout/            # Layout components
│   │   │   │   ├── Header.tsx
│   │   │   │   ├── Sidebar.tsx
│   │   │   │   ├── Footer.tsx
│   │   │   │   └── Container.tsx
│   │   │   └── feedback/          # User feedback
│   │   │       ├── Toast.tsx
│   │   │       ├── Alert.tsx
│   │   │       └── ConfirmDialog.tsx
│   │   │
│   │   ├── hooks/                 # Shared custom hooks
│   │   │   ├── useApi.ts          # API data fetching
│   │   │   ├── useAuth.ts         # Authentication
│   │   │   ├── useToast.ts        # Toast notifications
│   │   │   ├── useMediaQuery.ts   # Responsive design
│   │   │   ├── useDebounce.ts     # Debounce hook
│   │   │   └── useLocalStorage.ts # Local storage
│   │   │
│   │   ├── lib/                   # Core libraries
│   │   │   ├── api/               # API client
│   │   │   │   ├── client.ts      # Axios instance
│   │   │   │   ├── interceptors.ts
│   │   │   │   └── endpoints.ts
│   │   │   ├── auth/              # Auth utilities
│   │   │   │   ├── auth-options.ts
│   │   │   │   └── session.ts
│   │   │   ├── validation/        # Validators
│   │   │   │   ├── sa-id.validator.ts
│   │   │   │   ├── email.validator.ts
│   │   │   │   └── phone.validator.ts
│   │   │   ├── utils/             # Utility functions
│   │   │   │   ├── format.ts
│   │   │   │   ├── date.ts
│   │   │   │   └── cn.ts
│   │   │   └── logger/            # Logging system
│   │   │       └── logger.ts
│   │   │
│   │   ├── types/                 # Shared TypeScript types
│   │   │   ├── api.types.ts
│   │   │   ├── common.types.ts
│   │   │   └── index.ts
│   │   │
│   │   └── constants/             # App constants
│   │       ├── routes.ts          # Route definitions
│   │       ├── api-endpoints.ts   # API endpoints
│   │       └── config.ts          # App configuration
│   │
│   ├── app/                        # Next.js App Router
│   │   ├── (auth)/                # Auth route group
│   │   │   ├── login/
│   │   │   │   └── page.tsx
│   │   │   ├── register/
│   │   │   │   └── page.tsx
│   │   │   └── forgot-password/
│   │   │       └── page.tsx
│   │   │
│   │   ├── (backoffice)/          # Backoffice route group
│   │   │   ├── layout.tsx         # Protected layout
│   │   │   ├── dashboard/
│   │   │   ├── work-queues/
│   │   │   ├── cases/
│   │   │   ├── verification/
│   │   │   ├── reports/
│   │   │   └── fraud/
│   │   │
│   │   ├── (employer)/            # Employer route group
│   │   │   ├── layout.tsx
│   │   │   ├── dashboard/
│   │   │   ├── employees/
│   │   │   └── declarations/
│   │   │
│   │   ├── (employee)/            # Employee route group
│   │   │   ├── layout.tsx
│   │   │   ├── dashboard/
│   │   │   └── claims/
│   │   │
│   │   ├── api/                   # API routes
│   │   │   ├── auth/
│   │   │   │   └── [...nextauth]/
│   │   │   │       └── route.ts
│   │   │   └── health/
│   │   │       └── route.ts
│   │   │
│   │   ├── providers.tsx          # React providers
│   │   ├── layout.tsx             # Root layout
│   │   ├── page.tsx               # Home page
│   │   ├── error.tsx              # Error boundary
│   │   ├── loading.tsx            # Loading state
│   │   └── not-found.tsx          # 404 page
│   │
│   ├── styles/                     # Global styles
│   │   ├── globals.css
│   │   └── theme.ts
│   │
│   └── middleware.ts               # Next.js middleware (auth, logging)
│
├── public/                         # Static assets
│   ├── images/
│   │   ├── employment-labour-logo.png
│   │   └── uif-department-logo.png
│   ├── fonts/
│   └── favicon.ico
│
├── tests/                          # Test files
│   ├── unit/                      # Unit tests
│   ├── integration/               # Integration tests
│   └── e2e/                       # End-to-end tests (Playwright)
│
├── .storybook/                     # Storybook configuration
│
├── config/                         # Configuration files
│   ├── jest.config.js
│   ├── playwright.config.ts
│   └── storybook.config.js
│
├── docs/                           # Documentation
│   ├── ARCHITECTURE.md            # This file
│   ├── API-INTEGRATION.md         # Backend API integration
│   ├── DEPLOYMENT.md              # Deployment guide
│   └── CONTRIBUTING.md            # Contribution guidelines
│
├── .env.example                    # Environment variables template
├── .env.local                      # Local environment (not committed)
├── .env.production                 # Production environment
├── .eslintrc.json                  # ESLint configuration
├── .prettierrc                     # Prettier configuration
├── .gitignore                      # Git ignore rules
├── .dockerignore                   # Docker ignore rules
├── tailwind.config.ts              # Tailwind CSS configuration
├── tsconfig.json                   # TypeScript configuration
├── next.config.js                  # Next.js configuration
├── Dockerfile                      # Docker build instructions
├── docker-compose.yml              # Docker Compose orchestration
├── package.json                    # Dependencies and scripts
└── README.md                       # Project documentation
```

---

## 🎯 Key Architectural Decisions

### 1. Feature-Based vs Layer-Based Structure

**Decision:** Feature-based (domain-driven)
**Rationale:**
- Better scalability as teams grow
- Easier to understand domain boundaries
- Faster feature development (everything in one place)
- Simpler refactoring and maintenance

### 2. State Management Strategy

**Decision:** React Query + Zustand
**Rationale:**
- **React Query**: Server state management (API data fetching, caching)
- **Zustand**: Client state management (UI state, user preferences)
- Avoids Redux complexity
- Better TypeScript support
- Smaller bundle size

### 3. Styling Approach

**Decision:** Tailwind CSS + Headless UI
**Rationale:**
- Utility-first CSS for rapid development
- Excellent tree-shaking (small bundle size)
- Consistent design system
- Great developer experience
- No CSS-in-JS runtime cost

### 4. Form Management

**Decision:** React Hook Form + Zod
**Rationale:**
- Excellent performance (minimal re-renders)
- TypeScript-first validation with Zod
- Backend validation alignment
- Great developer experience

### 5. Testing Strategy

**Decision:** Jest + React Testing Library + Playwright
**Rationale:**
- **Jest**: Unit tests, component tests
- **React Testing Library**: Component integration tests
- **Playwright**: E2E tests across browsers
- Industry standard tools

### 6. Code Splitting Strategy

**Decision:** Route-based + component-based
**Rationale:**
- Automatic code splitting by Next.js routes
- Manual splitting for heavy components
- Lazy loading for below-the-fold content

---

## 🔒 Security Architecture

### 1. Authentication Flow

```
┌─────────────┐
│   Browser   │
└──────┬──────┘
       │
       │ 1. Login Request (username, password, captcha)
       ▼
┌─────────────────┐
│   Next.js API   │ (NextAuth.js)
└────────┬────────┘
         │
         │ 2. Forward to Spring Boot
         ▼
┌──────────────────┐
│ Spring Boot API  │
└────────┬─────────┘
         │
         │ 3. Validate with Keycloak
         ▼
┌──────────────────┐
│    Keycloak      │ (Multi-realm)
└────────┬─────────┘
         │
         │ 4. Return JWT tokens
         ▼
┌──────────────────┐
│ Spring Boot API  │
└────────┬─────────┘
         │
         │ 5. Return tokens + user info
         ▼
┌─────────────────┐
│   Next.js API   │
└────────┬────────┘
         │
         │ 6. Set httpOnly cookie
         ▼
┌─────────────┐
│   Browser   │
└─────────────┘
```

### 2. Security Headers

Implemented in `next.config.js`:
- **Strict-Transport-Security**: Force HTTPS
- **X-Frame-Options**: Prevent clickjacking
- **X-Content-Type-Options**: Prevent MIME sniffing
- **X-XSS-Protection**: XSS filter
- **Content-Security-Policy**: Restrict resource loading
- **Referrer-Policy**: Control referrer information

### 3. Input Validation

**Client-Side** (UX):
- Real-time validation with Zod schemas
- Immediate user feedback
- SA ID Luhn algorithm
- Email/phone format validation

**Server-Side** (Security):
- Backend validates all inputs
- Sanitization and escaping
- Rate limiting
- CSRF protection

### 4. Token Management

- JWT tokens stored in httpOnly cookies (XSS protection)
- Automatic token refresh before expiry
- Secure logout (invalidate tokens)
- Session monitoring

---

## ⚡ Performance Optimizations

### 1. Code Splitting

```typescript
// Route-based (automatic)
// Each page is a separate chunk

// Component-based (manual)
import dynamic from 'next/dynamic';

const HeavyComponent = dynamic(() => import('./HeavyComponent'), {
  loading: () => <Spinner />,
  ssr: false
});
```

### 2. Image Optimization

```typescript
import Image from 'next/image';

<Image
  src="/images/logo.png"
  alt="UIF Logo"
  width={200}
  height={100}
  priority // For above-the-fold images
/>
```

### 3. Data Fetching

```typescript
// React Query with cache management
const { data, isLoading, error } = useQuery({
  queryKey: ['cases', filters],
  queryFn: () => caseService.getCases(filters),
  staleTime: 5 * 60 * 1000, // 5 minutes
  cacheTime: 10 * 60 * 1000, // 10 minutes
});
```

### 4. Bundle Optimization

- Tree-shaking enabled
- Dead code elimination
- Compression (gzip/brotli)
- Minimized dependencies

**Bundle Size Targets:**
- Main bundle: < 100KB (gzipped)
- Total JS: < 300KB (gzipped)
- First Contentful Paint: < 1.5s
- Time to Interactive: < 3.5s

---

## 🧪 Testing Strategy

### 1. Unit Tests (Jest)

```typescript
// tests/unit/lib/validation/sa-id.validator.test.ts
describe('validateSAIDNumber', () => {
  it('should validate correct SA ID', () => {
    const result = validateSAIDNumber('9001015009087');
    expect(result.valid).toBe(true);
  });

  it('should reject invalid checksum', () => {
    const result = validateSAIDNumber('1234567890123');
    expect(result.valid).toBe(false);
  });
});
```

### 2. Component Tests (React Testing Library)

```typescript
// tests/integration/features/auth/LoginForm.test.tsx
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { LoginForm } from '@/features/auth/components/LoginForm';

describe('LoginForm', () => {
  it('should display validation errors for empty fields', async () => {
    render(<LoginForm />);

    fireEvent.click(screen.getByText('Login'));

    await waitFor(() => {
      expect(screen.getByText('Username is required')).toBeInTheDocument();
      expect(screen.getByText('Password is required')).toBeInTheDocument();
    });
  });
});
```

### 3. E2E Tests (Playwright)

```typescript
// tests/e2e/auth/login.spec.ts
import { test, expect } from '@playwright/test';

test('should login successfully with valid credentials', async ({ page }) => {
  await page.goto('/auth/login');

  await page.fill('[name="username"]', '9001015009087');
  await page.fill('[name="password"]', 'Admin123!');
  await page.fill('[name="captcha"]', 'ABC123');

  await page.click('button[type="submit"]');

  await expect(page).toHaveURL('/backoffice/dashboard');
});
```

**Coverage Targets:**
- Unit tests: > 80%
- Component tests: > 70%
- E2E tests: Critical user flows

---

## 📊 Monitoring & Logging

### 1. Application Logging

```typescript
import { logger } from '@/shared/lib/logger';

logger.debug('User action:', { userId, action: 'login' });
logger.info('API request successful:', { endpoint: '/api/cases' });
logger.warn('Validation failed:', { field: 'email', value });
logger.error('API error:', { status: 500, message });
```

### 2. Error Tracking (Sentry)

```typescript
// Automatic error capture
// Captures unhandled errors, promise rejections
// Source maps for production debugging
```

### 3. Performance Monitoring

```typescript
// Web Vitals tracking
import { getCLS, getFID, getFCP, getLCP, getTTFB } from 'web-vitals';

getCLS(console.log);
getFID(console.log);
getFCP(console.log);
getLCP(console.log);
getTTFB(console.log);
```

---

## 🚀 Deployment Architecture

### Development
```
Developer → Git Push → GitHub → Vercel Preview
```

### Staging
```
Main Branch → GitHub Actions → Build → Deploy to Staging → E2E Tests
```

### Production
```
Release Tag → GitHub Actions → Build → Docker Image → Deploy to Production → Health Checks
```

---

## 🔗 Backend Integration

### API Client Configuration

```typescript
// src/shared/lib/api/client.ts
const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Automatic auth token injection
apiClient.interceptors.request.use(async (config) => {
  const session = await getSession();
  if (session?.accessToken) {
    config.headers.Authorization = `Bearer ${session.accessToken}`;
  }
  return config;
});
```

### API Endpoints Mapping

| Frontend Service | Backend Endpoint | Method |
|-----------------|------------------|--------|
| `authService.login()` | `/api/auth/login` | POST |
| `caseService.getCases()` | `/api/backoffice/cases` | GET |
| `employerService.register()` | `/api/employer-registration/register` | POST |
| `captchaService.generate()` | `/api/captcha/generate` | GET |
| `deviceTrustService.register()` | `/api/devices/trust` | POST |

---

## 📈 Scalability Considerations

### 1. Horizontal Scaling
- Stateless frontend (JWT tokens)
- Load balancing support
- CDN for static assets

### 2. Team Scaling
- Feature-based modules (parallel development)
- Clear ownership boundaries
- Independent deployments

### 3. Codebase Growth
- Monorepo ready (Turborepo/Nx)
- Shared component library
- Design system

---

## ✅ Production Checklist

### Pre-Deployment
- [ ] TypeScript strict mode enabled
- [ ] ESLint errors resolved
- [ ] Unit test coverage > 80%
- [ ] E2E tests passing
- [ ] Bundle size < 300KB
- [ ] Performance metrics met
- [ ] Security audit passed
- [ ] Accessibility audit passed

### Deployment
- [ ] Environment variables configured
- [ ] Database migrations applied
- [ ] Cache warming
- [ ] Health checks configured
- [ ] Monitoring enabled
- [ ] Error tracking active

### Post-Deployment
- [ ] Smoke tests passed
- [ ] Performance monitoring
- [ ] Error rate < 0.1%
- [ ] Response time < 2s
- [ ] User feedback collection

---

## 📚 Further Reading

- [Next.js Documentation](https://nextjs.org/docs)
- [React Query Best Practices](https://tanstack.com/query/latest/docs/react/guides/best-practices)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
- [Web.dev Performance](https://web.dev/performance)
- [OWASP Security Guidelines](https://owasp.org/www-project-web-security-testing-guide/)

---

**Last Updated:** April 15, 2026
**Maintained By:** UIF Online Development Team
