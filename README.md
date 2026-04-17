# UIF Online Frontend - Next.js Application

Production-grade Next.js 14 frontend for the UIF Online Portal, integrating with Spring Boot backend.

## Technology Stack

- **Framework:** Next.js 14.1 with App Router
- **Language:** TypeScript 5.3
- **Styling:** Tailwind CSS 3.4
- **State Management:** Zustand + React Query
- **Forms:** React Hook Form + Zod validation
- **Authentication:** NextAuth.js with Keycloak
- **HTTP Client:** Axios + SWR
- **Testing:** Jest + React Testing Library
- **Docker:** Multi-stage build for production deployment

## Prerequisites

### Required Software:

1. **Node.js** - Version 18.0.0 or higher
   ```bash
   # Check version
   node --version
   # Should output: v18.x.x or higher
   ```
   Download: https://nodejs.org/

2. **npm** - Version 9.0.0 or higher (comes with Node.js)
   ```bash
   npm --version
   # Should output: 9.x.x or higher
   ```

3. **Docker** - For containerized deployment
   ```bash
   docker --version
   # Should output: Docker version 20.x.x or higher
   ```
   Download: https://www.docker.com/products/docker-desktop

4. **Docker Compose** - For orchestration (included with Docker Desktop)
   ```bash
   docker-compose --version
   # Should output: docker-compose version 1.29.x or higher
   ```

### Optional (Recommended):

5. **VS Code** - IDE with excellent TypeScript support
   - Download: https://code.visualstudio.com/
   - Extensions:
     - ESLint
     - Prettier
     - Tailwind CSS IntelliSense
     - TypeScript Error Translator

6. **Git** - Version control
   ```bash
   git --version
   ```

## Quick Start

### 1. Install Dependencies

```bash
cd /Users/dhlabanu/Development/Afrinova-Digital/Projects/uif-online-frontend
npm install
```

### 2. Environment Setup

Create `.env.local` file:

```bash
cp .env.example .env.local
```

Edit `.env.local` with your configuration:

```env
# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:8055/uif-online
NEXT_PUBLIC_API_TIMEOUT=30000

# Keycloak Authentication
NEXT_PUBLIC_KEYCLOAK_URL=http://localhost:8180
NEXT_PUBLIC_KEYCLOAK_REALM=uif-online-employer-portal
NEXT_PUBLIC_KEYCLOAK_CLIENT_ID=uif-online-web
NEXTAUTH_SECRET=your-secret-key-here-change-in-production
NEXTAUTH_URL=http://localhost:3000

# Application Configuration
NEXT_PUBLIC_APP_NAME=UIF Online Portal
NEXT_PUBLIC_APP_VERSION=1.0.0
NEXT_PUBLIC_ENVIRONMENT=development
```

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Development Commands

```bash
# Development server
npm run dev

# Type checking
npm run type-check

# Linting
npm run lint

# Format code
npm run format

# Run tests
npm run test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm run test:coverage

# Production build
npm run build

# Start production server
npm run start
```

## Docker Deployment

### Build Docker Image

```bash
docker build -t uif-online-frontend:latest .
```

### Run with Docker Compose

```bash
# Start frontend + backend network
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

### Production Deployment

```bash
# Build for production
docker build -t uif-online-frontend:1.0.0 .

# Run production container
docker run -d \
  --name uif-frontend \
  -p 3000:3000 \
  --env-file .env.production \
  --network uif-network \
  --restart unless-stopped \
  uif-online-frontend:1.0.0

# Health check
curl http://localhost:3000/api/health
```

## Project Structure

```
uif-online-frontend/
├── src/
│   ├── app/                    # Next.js 14 App Router
│   │   ├── (auth)/            # Authentication routes
│   │   │   ├── login/
│   │   │   ├── register/
│   │   │   └── forgot-password/
│   │   ├── (employer)/        # Employer portal routes
│   │   │   ├── dashboard/
│   │   │   ├── employees/
│   │   │   ├── declarations/
│   │   │   └── profile/
│   │   ├── (backoffice)/      # Backoffice routes (staff only)
│   │   │   ├── dashboard/
│   │   │   ├── cases/
│   │   │   ├── workqueue/
│   │   │   └── reports/
│   │   ├── api/               # API routes (proxy to Spring Boot)
│   │   ├── layout.tsx         # Root layout
│   │   ├── page.tsx           # Home page
│   │   └── globals.css        # Global styles
│   │
│   ├── components/            # Reusable components
│   │   ├── ui/               # UI primitives (buttons, inputs, etc.)
│   │   ├── forms/            # Form components
│   │   ├── layout/           # Layout components (header, sidebar)
│   │   └── shared/           # Shared business components
│   │
│   ├── lib/                   # Core libraries
│   │   ├── api/              # API client configuration
│   │   ├── auth/             # Authentication logic
│   │   ├── utils/            # Utility functions
│   │   └── constants/        # App constants
│   │
│   ├── services/              # API service layer
│   │   ├── employer.service.ts
│   │   ├── employee.service.ts
│   │   ├── declaration.service.ts
│   │   ├── auth.service.ts
│   │   └── backoffice.service.ts
│   │
│   ├── hooks/                 # Custom React hooks
│   │   ├── useAuth.ts
│   │   ├── useApi.ts
│   │   └── useToast.ts
│   │
│   ├── types/                 # TypeScript type definitions
│   │   ├── api.types.ts
│   │   ├── auth.types.ts
│   │   ├── employer.types.ts
│   │   └── employee.types.ts
│   │
│   └── middleware.ts          # Next.js middleware (auth, logging)
│
├── public/                    # Static assets
│   ├── images/
│   ├── fonts/
│   └── favicon.ico
│
├── tests/                     # Test files
│   ├── unit/
│   ├── integration/
│   └── e2e/
│
├── .env.example               # Environment variables template
├── .env.local                 # Local environment (not committed)
├── .env.production            # Production environment
├── .eslintrc.json             # ESLint configuration
├── .prettierrc                # Prettier configuration
├── tailwind.config.ts         # Tailwind CSS configuration
├── tsconfig.json              # TypeScript configuration
├── next.config.js             # Next.js configuration
├── Dockerfile                 # Docker build instructions
├── docker-compose.yml         # Docker Compose orchestration
├── package.json               # Dependencies and scripts
└── README.md                  # This file
```

## Integration with Spring Boot Backend

### API Client Configuration

The frontend integrates with the Spring Boot backend at `http://localhost:8055/uif-online`.

**API Service Example:**

```typescript
// src/services/employer.service.ts
import { apiClient } from '@/lib/api/client';
import type { EmployerRegistrationRequest, EmployerResponse } from '@/types';

export const employerService = {
  register: async (data: EmployerRegistrationRequest): Promise<EmployerResponse> => {
    const response = await apiClient.post('/api/employer-registration/register', data);
    return response.data;
  },

  getProfile: async (): Promise<EmployerResponse> => {
    const response = await apiClient.get('/api/profile/employer');
    return response.data;
  },
};
```

### Authentication Flow

1. User logs in → Frontend calls `/api/auth/login` (proxied to Spring Boot)
2. Spring Boot validates → Returns JWT token
3. NextAuth.js stores token securely in httpOnly cookie
4. Subsequent requests include JWT in `Authorization: Bearer {token}` header
5. Spring Boot validates JWT → Processes request

### CORS Configuration (Spring Boot)

Ensure your Spring Boot `CorsConfig` allows requests from Next.js:

```yaml
# application.yml
cors:
  allowed-origins:
    - http://localhost:3000
    - https://uif-online.labour.gov.za
  allowed-methods:
    - GET
    - POST
    - PUT
    - DELETE
    - OPTIONS
  allowed-headers:
    - Authorization
    - Content-Type
    - X-Requested-With
  exposed-headers:
    - X-Total-Count
  allow-credentials: true
  max-age: 3600
```

## Production Checklist

### Pre-Deployment

- [ ] Set `NEXTAUTH_SECRET` to a strong random value
- [ ] Configure production API URLs in `.env.production`
- [ ] Enable HTTPS (TLS certificates)
- [ ] Set up CDN for static assets
- [ ] Configure monitoring (Sentry, LogRocket)
- [ ] Run security audit: `npm audit`
- [ ] Run build: `npm run build`
- [ ] Test production build locally: `npm run start`

### Docker Production

- [ ] Build production image
- [ ] Scan image for vulnerabilities: `docker scan uif-online-frontend:latest`
- [ ] Push to container registry
- [ ] Deploy to Kubernetes/Docker Swarm
- [ ] Configure health checks
- [ ] Set up auto-scaling policies
- [ ] Configure backup and rollback procedures

### Monitoring

- [ ] Set up application performance monitoring (APM)
- [ ] Configure error tracking (Sentry)
- [ ] Set up log aggregation (ELK stack)
- [ ] Configure uptime monitoring (UptimeRobot, Pingdom)
- [ ] Set up alerting (PagerDuty, Slack)

## Performance Optimizations

- ✅ Image optimization (Next.js Image component)
- ✅ Code splitting (automatic with Next.js)
- ✅ Tree shaking (production builds)
- ✅ Compression (gzip/brotli)
- ✅ Caching headers (static assets)
- ✅ Lazy loading (React.lazy + Suspense)
- ✅ Prefetching (Next.js Link component)
- ✅ Service Worker (optional PWA support)

## Security Features

- ✅ Content Security Policy (CSP) headers
- ✅ HTTPS enforcement (HSTS)
- ✅ XSS protection headers
- ✅ CSRF protection (SameSite cookies)
- ✅ Input validation (Zod schemas)
- ✅ SQL injection prevention (parameterized queries on backend)
- ✅ Rate limiting (API middleware)
- ✅ Secure authentication (JWT, httpOnly cookies)

## Troubleshooting

### Common Issues:

**1. "Module not found" errors**
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

**2. Port 3000 already in use**
```bash
# Find process using port 3000
lsof -i :3000
# Kill process
kill -9 <PID>
```

**3. Docker build fails**
```bash
# Clear Docker cache
docker system prune -a
# Rebuild
docker-compose build --no-cache
```

**4. API calls fail (CORS errors)**
- Check Spring Boot CORS configuration
- Verify `NEXT_PUBLIC_API_URL` is correct
- Check network connectivity: `curl http://localhost:8055/uif-online/actuator/health`

## Support & Contact

- **Project Repository:** https://github.com/yourusername/uif-online-frontend
- **Issue Tracker:** https://github.com/yourusername/uif-online-frontend/issues
- **Documentation:** https://docs.uif-online.labour.gov.za
- **Team Email:** uif-online@labour.gov.za

## License

Proprietary - South African Department of Labour
