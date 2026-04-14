import { Metadata } from 'next';
import { Inter } from 'next/font/google';
import '@/index.css';

import { Suspense } from 'react';
import { AppProviders } from '@/components/providers/AppProviders';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'NexusAI Enterprise Suite',
  description: 'A platform for businesses to operate specialized AI agents.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className={inter.className}>
        <AppProviders>
          <Suspense fallback={<div>Carregando...</div>}>
            {children}
          </Suspense>
        </AppProviders>
      </body>
    </html>
  );
}
