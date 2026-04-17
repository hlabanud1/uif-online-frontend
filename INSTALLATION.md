# UIF Online Frontend - Installation Guide

## Complete Installation Instructions

### Step 1: Install Dependencies

```bash
cd /Users/dhlabanu/Development/Afrinova-Digital/Projects/uif-online-frontend
npm install
```

This will install all required dependencies including:
- Next.js 14.1.0
- React 18.2.0
- TypeScript 5.3.3
- Tailwind CSS 3.4.1
- Axios for API calls
- React Query for data fetching
- NextAuth.js for authentication
- React Hook Form + Zod for forms
- Headless UI for components
- And many more...

### Step 2: Configure Environment

```bash
cp .env.example .env.local
```

Edit `.env.local` with your configuration. The file is already pre-configured with local development defaults.

### Step 3: Start Development Server

```bash
npm run dev
```

The application will start on [http://localhost:3000](http://localhost:3000)

### Step 4: Verify Backend Connection

Make sure the Spring Boot backend is running:
```bash
curl http://localhost:8055/uif-online/actuator/health
```

Expected response:
```json
{"status":"UP"}
```

### Step 5: Verify Keycloak Connection

Make sure Keycloak is running:
```bash
curl http://localhost:8180/
```

## Quick Test Checklist

After installation, verify these features work:

- [ ] Application loads at http://localhost:3000
- [ ] Login page displays correctly with government branding
- [ ] CAPTCHA generates and refreshes
- [ ] Portal selection dropdown shows all 3 options
- [ ] Form validation works (try submitting empty form)
- [ ] Navigation redirects to login work

## Common Installation Issues

### Issue: npm install fails

**Solution:**
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

### Issue: Port 3000 already in use

**Solution:**
```bash
# Find and kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Or change port in package.json
# "dev": "next dev -p 3001"
```

### Issue: TypeScript errors

**Solution:**
```bash
# Run type check
npm run type-check

# Most errors will auto-resolve after first successful build
```

### Issue: Tailwind CSS not working

**Solution:**
```bash
# Verify Tailwind is installed
npm list tailwindcss

# Rebuild
rm -rf .next
npm run dev
```

## Next Steps

After successful installation:

1. **Explore the Application**
   - Login page: http://localhost:3000/auth/login
   - Dashboard: http://localhost:3000/backoffice/dashboard (after login)

2. **Customize Branding**
   - Replace logo placeholders in `public/logos/`
   - Update colors in `tailwind.config.ts`
   - Modify header in `src/components/layout/Header.tsx`

3. **Configure Keycloak**
   - Create realms: uif-online-backoffice, uif-online-employer-portal, uif-online-employee-portal
   - Create clients with correct redirect URIs
   - Update client secrets in `.env.local`

4. **Test API Integration**
   - Verify all API endpoints return data
   - Check CORS configuration in backend
   - Test file uploads

5. **Run Tests**
   ```bash
   npm run test
   ```

## Production Deployment

See `README.md` for detailed production deployment instructions including:
- Docker build and deployment
- Environment variable configuration
- Security hardening
- Performance optimization
- Monitoring setup

## Support

For issues during installation:
- Check the troubleshooting section in README.md
- Review logs: Check browser console and terminal output
- Contact: uif-online@labour.gov.za
