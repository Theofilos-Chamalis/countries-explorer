import type { Metadata, Viewport } from 'next';
import { Figtree } from 'next/font/google';
import Link from 'next/link';
import { ThemeProvider } from 'next-themes';
import type { ReactNode } from 'react';
import { ThemeToggle } from '@/components/theme-toggle';
import { SITE_NAME, SITE_URL } from '@/lib/site';
import './globals.css';

const figtree = Figtree({ subsets: ['latin'], variable: '--font-figtree' });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_NAME, template: `%s | ${SITE_NAME}` },
  description:
    'Flags, capitals, population, currencies and neighbours of 250 countries and territories.',
  openGraph: { siteName: SITE_NAME, type: 'website' },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f5f7f9' },
    { media: '(prefers-color-scheme: dark)', color: '#0f141b' },
  ],
};

const RootLayout = ({ children }: { children: ReactNode }) => (
  <html lang="en" className={figtree.variable} suppressHydrationWarning>
    <body className="flex min-h-dvh flex-col">
      <ThemeProvider attribute="class" disableTransitionOnChange>
        <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-3 sm:px-8">
          <Link
            href="/"
            className="-mx-1 rounded-md px-1 py-2 text-lg font-bold tracking-tight"
          >
            {SITE_NAME}
          </Link>
          <ThemeToggle />
        </header>
        <main className="mx-auto w-full max-w-7xl grow px-4 sm:px-8">
          {children}
        </main>
        <footer className="mx-auto w-full max-w-7xl px-4 py-10 text-sm text-quiet sm:px-8">
          Data from{' '}
          <a
            href="https://github.com/mledoze/countries"
            className="underline underline-offset-4 hover:text-ink"
          >
            mledoze/countries
          </a>{' '}
          (ODbL) and{' '}
          <a
            href="https://cldr.unicode.org"
            className="underline underline-offset-4 hover:text-ink"
          >
            Unicode CLDR
          </a>
          . Map from Natural Earth.{' '}
          <a
            href="https://github.com/Theofilos-Chamalis/countries-explorer"
            className="underline underline-offset-4 hover:text-ink"
          >
            Source code
          </a>
        </footer>
      </ThemeProvider>
    </body>
  </html>
);

export default RootLayout;
