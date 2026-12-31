import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { AskButton } from '@/components/ask/ask-button';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { profile } from '@/content/profile';
import { siteName, siteUrl } from '@/lib/site';
import { textFont } from '@/styles/fonts';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: siteName, template: `%s | ${profile.name}` },
  description: profile.summary,
  applicationName: profile.name,
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  formatDetection: { telephone: false, address: false, email: false },
};

export const viewport: Viewport = {
  themeColor: '#ffa6c9',
  colorScheme: 'light',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" className={textFont.variable} data-scroll-behavior="smooth">
      <body className="font-sans antialiased">
        <SiteHeader />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <SiteFooter />
        <AskButton />
      </body>
    </html>
  );
}
