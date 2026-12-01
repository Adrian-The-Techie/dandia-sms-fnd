import type { Metadata } from 'next';
import { Outfit } from 'next/font/google';
import ThemeRegistry from '@/theme/ThemeRegistry';
import { AuthProvider } from '@/context/AuthContext';
import './globals.css';

const outfit = Outfit({ subsets: ['latin'], display: 'swap', variable: '--font-outfit' });

export const metadata: Metadata = {
  title: { default: 'Dandia SMS — Reliable Bulk SMS Solutions', template: '%s — Dandia SMS' },
  description: 'Send, manage and analyse SMS campaigns for your organisation with Dandia SMS Portal.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${outfit.variable} ${outfit.className}`}>
      <body>
        <ThemeRegistry>
          <AuthProvider>
            {children}
          </AuthProvider>
        </ThemeRegistry>
      </body>
    </html>
  );
}
