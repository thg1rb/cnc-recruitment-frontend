import * as React from 'react';

import './globals.css';
import '@radix-ui/themes/styles.css';
import type { Metadata } from 'next';
import Navbar from '@/components/layout/navbar';
import { ThemeProvider } from '@/components/theme-provider';
import { Noto_Sans_Thai } from 'next/font/google';

export const metadata: Metadata = {
  title: 'CNC Lab',
  description: 'Research lab at Kasetsart University',
};

const notoSanThai = Noto_Sans_Thai({
  weight: [
    '100',
    '200',
    '300',
    '400',
    '500',
    '600',
    '700',
    '800',
    '900',
  ],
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
    <html lang='th'>
      <body className={notoSanThai.className}>
        <ThemeProvider
          attribute='class'
          defaultTheme='class'
          enableSystem
          disableTransitionOnChange
        >
          <Navbar />
          <div className='px-[33px] sm:px-[56px] md:px-[100px] py-[5.8rem]'>
            {children}
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
