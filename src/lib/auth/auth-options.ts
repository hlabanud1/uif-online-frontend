import { NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      id: 'credentials',
      name: 'Credentials',
      credentials: {
        username: { label: 'Username', type: 'text' },
        password: { label: 'Password', type: 'password' },
        realm: { label: 'Realm', type: 'text' },
        captchaId: { label: 'Captcha ID', type: 'text' },
        captchaInput: { label: 'Captcha', type: 'text' }
      },
      async authorize(credentials) {
        if (!credentials) {
          throw new Error('No credentials provided');
        }

        const { username, password, realm, captchaId, captchaInput } = credentials;

        try {
          // Call backend staff login API (CAPTCHA required per BRS 6.1.1)
          const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/staff/login`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              employeeNumber: username,
              password: password,
              captchaId: captchaId,
              captchaInput: captchaInput
            }),
          });

          if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || 'Authentication failed');
          }

          const data = await response.json();

          // Return user object with tokens
          return {
            id: username,
            name: username,
            email: username,
            accessToken: data.accessToken,
            refreshToken: data.refreshToken,
            realm: realm || 'backoffice',
            expiresIn: data.expiresIn
          };
        } catch (error: any) {
          console.error('Login error:', error);
          throw new Error(error.message || 'Authentication failed');
        }
      },
    }),
  ],

  session: {
    strategy: 'jwt',
    maxAge: 30 * 60, // 30 minutes
  },

  pages: {
    signIn: '/auth/login',
    error: '/auth/error',
  },

  callbacks: {
    async jwt({ token, user, account }) {
      // On sign in, add user data to token
      if (user) {
        token.accessToken = (user as any).accessToken;
        token.refreshToken = (user as any).refreshToken;
        token.realm = (user as any).realm;
        token.expiresIn = (user as any).expiresIn;
        token.id = user.id;
        token.name = user.name;
        token.email = user.email;
      }

      return token;
    },

    async session({ session, token }) {
      // Pass token data to session
      session.accessToken = token.accessToken as string;
      session.refreshToken = token.refreshToken as string;
      session.realm = token.realm as string;
      session.user.id = token.id as string;
      session.user.email = token.email as string;
      session.user.name = token.name as string;

      return session;
    },

    async redirect({ url, baseUrl }) {
      // Always allow the URL if it starts with baseUrl (prevents infinite loops)
      if (url.startsWith(baseUrl)) return url;
      // For callback URLs, default to base URL (session will be available client-side)
      return baseUrl;
    },
  },

  events: {
    async signOut({ token }) {
      // Custom logout logic if needed
      console.log('User signed out:', token.id);
    },
  },

  debug: process.env.NODE_ENV === 'development',
};
