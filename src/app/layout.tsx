import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import '@/styles/globals.css';
import { Providers } from './providers';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'UIF Online Portal - Fast. Simple. Secure.',
  description:
    'Unemployment Insurance Fund Online Portal for employers, employees, and backoffice staff',
  keywords: ['UIF', 'Unemployment Insurance', 'South Africa', 'Department of Employment and Labour'],
  authors: [{ name: 'Department of Employment and Labour' }],
  viewport: 'width=device-width, initial-scale=1',
  themeColor: '#2B2F5C',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full">
      <body className={`${inter.className} h-full`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
