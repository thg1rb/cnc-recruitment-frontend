import * as React from 'react';

import './globals.css';
import '@radix-ui/themes/styles.css';
import type { Metadata } from 'next';
import { ThemeProvider } from '@/components/theme-provider';
import { Noto_Sans_Thai } from 'next/font/google';
import QueryClientProvider from '@/lib/react-query/QueryClientProvider';
import Footer from '@/components/layout/footer';

export const metadata: Metadata = {
  title: 'CNC Lab',
  description: 'Research lab at Kasetsart University',
};

const notoSanThai = Noto_Sans_Thai({
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
  preload: true,
  style: ['normal'],
  subsets: ['latin', 'latin-ext', 'thai'],
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang='th' className=' scroll-smooth'>
      <body className={notoSanThai.className}>
        <QueryClientProvider>
          <ThemeProvider
            attribute='class'
            defaultTheme='class'
            enableSystem
            disableTransitionOnChange
          >
            {children}
          </ThemeProvider>
        </QueryClientProvider>
      </body>
    </html>
  );
}
