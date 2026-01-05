import type { Metadata, Viewport } from 'next'
import Script from 'next/script'
import { Inter } from 'next/font/google'
import '@/app/globals.css'
import { AppProviders } from '@/components/providers/AppProviders'
import ProtectAllPages from '@/components/auth/ProtectAllPages'
 
const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3001'),
  title: 'Midora AI Admin - Admin Dashboard',
  description: 'Admin dashboard for managing the Midora AI platform',
  keywords: ['Admin', 'Dashboard', 'Midora AI', 'Management'],
  authors: [{ name: 'Midora AI Team' }],
  creator: 'Midora AI',
  publisher: 'Midora AI',
  robots: 'noindex, nofollow',
  openGraph: {
    title: 'Midora AI Admin - Admin Dashboard',
    description: 'Admin dashboard for managing the Midora AI platform',
    url: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3001',
    siteName: 'Midora AI Admin',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Midora AI Admin - Admin Dashboard',
    description: 'Admin dashboard for managing the Midora AI platform',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#a855f7',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        {/* Blocking inline script - runs immediately before anything else renders */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('midora-admin-theme');
                  var getSystemTheme = function() {
                    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
                  };
                  var getResolvedTheme = function(t) {
                    if (t === 'system' || !t) return getSystemTheme();
                    return t;
                  };
                  var resolvedTheme = getResolvedTheme(theme);
                  var root = document.documentElement;
                  var body = document.body;
                  
                  if (resolvedTheme === 'dark') {
                    root.setAttribute('data-theme', 'dark');
                    root.style.backgroundColor = '#212121';
                    if (body) body.style.backgroundColor = '#212121';
                  } else {
                    root.removeAttribute('data-theme');
                    root.style.backgroundColor = '#ffffff';
                    if (body) body.style.backgroundColor = '#ffffff';
                  }
                } catch (e) {
                  console.error('Theme initialization error:', e);
                }
              })();
            `,
          }}
        />
        <Script
          id="theme-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  const theme = localStorage.getItem('midora-admin-theme');
                  const getSystemTheme = () => {
                    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
                  };
                  const getResolvedTheme = (t) => {
                    if (t === 'system' || !t) return getSystemTheme();
                    return t;
                  };
                  const resolvedTheme = getResolvedTheme(theme);
                  const root = document.documentElement;
                  const body = document.body;
                  
                  if (resolvedTheme === 'dark') {
                    root.setAttribute('data-theme', 'dark');
                    root.style.backgroundColor = '#212121';
                    if (body) {
                      body.style.backgroundColor = '#212121';
                    }
                  } else {
                    root.removeAttribute('data-theme');
                    root.style.backgroundColor = '#ffffff';
                    if (body) {
                      body.style.backgroundColor = '#ffffff';
                    }
                  }
                } catch (e) {
                  console.error('Theme initialization error:', e);
                }
              })();
            `,
          }}
        />
        <AppProviders>
          <ProtectAllPages>
            {children}
          </ProtectAllPages>
        </AppProviders>
      </body>
    </html>
  )
}

