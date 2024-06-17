import * as React from "react";

import './globals.css';
import '@radix-ui/themes/styles.css';
import { Theme } from '@radix-ui/themes';
import type { Metadata } from 'next';
import Providers from '@/redux/Provider';
import Navbar from '@/components/layout/Navbar';
import { ThemeProvider } from '@/components/theme-provider';
import { Inter as FontSans } from 'next/font/google';
import { cn } from '@/lib/utils';
import Footer from '@/components/layout/Footer';
import {NextUIProvider} from "@nextui-org/system";

export const metadata: Metadata = {
  title: 'CNC Lab',
  description: 'Research lab at Kasetsart University',
};

export const fontSans = FontSans({
  subsets: ['latin'],
  variable: '--font-sans',
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang='th'>
        <body className={cn('font-sans antialiased', fontSans.variable)}>
          <NextUIProvider>
              <ThemeProvider
                  attribute='class'
                  defaultTheme='class'
                  enableSystem
                  disableTransitionOnChange
                >
                  <Navbar />
                  <div className='px-[33px] sm:px-[56px] md:px-[100px] py-[5.8rem]'>{children}</div>
              </ThemeProvider>
          </NextUIProvider>
      </body>
    </html>
  );
}
