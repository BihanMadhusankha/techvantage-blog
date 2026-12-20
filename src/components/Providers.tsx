'use client';

import { ThemeProvider } from 'next-themes';
import { ReactNode } from 'react';
import { WebMCPTools } from '@/components/WebMCPTools';

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <WebMCPTools />
      {children}
    </ThemeProvider>
  );
}
