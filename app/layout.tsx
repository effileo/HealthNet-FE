import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "@/components/ui/sonner"
import { AuthProvider } from "@/components/auth/auth-provider"
import { ModeToggle } from "@/components/mode-toggle"
import { QueryProvider } from "@/components/query-provider"
import { ErrorBoundary } from "@/components/error-boundary"
import { SessionTimeout } from "@/components/session-timeout"
import { AppSessionTimeout } from "@/components/app-session-timeout"
import { LanguageProvider } from "@/components/language-provider"
import { NationalLoader } from "@/components/national-loader"
import { Suspense } from "react"
import { RetryButton } from "@/components/retry-button"

// Optimized font loading with performance settings
const geist = Geist({
  subsets: ["latin"],
  display: "swap",
  preload: true,
  variable: "--font-geist",
})

const geistMono = Geist_Mono({
  subsets: ["latin"],
  display: "swap",
  preload: true,
  variable: "--font-geist-mono",
})

export const metadata: Metadata = {
  metadataBase: new URL('https://healthnet.et'),
  title: {
    default: "HealthNet - National Electronic Health Records",
    template: "%s | HealthNet EHR"
  },
  description: "Ethiopia's unified National Electronic Health Record system connecting healthcare facilities nationwide.",
  keywords: ["EHR", "Ethiopia", "Healthcare", "Medical Records", "National Health"],
  authors: [{ name: "Ethiopian Ministry of Health" }],
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
    shortcut: "/favicon.ico",
  },
  openGraph: {
    type: "website",
    locale: "en_ET",
    url: "https://healthnet.et",
    siteName: "HealthNet EHR",
    title: "HealthNet - National Electronic Health Records",
    description: "Ethiopia's unified National Electronic Health Record system",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "HealthNet EHR System",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "HealthNet EHR",
    description: "Ethiopia's national healthcare platform",
    images: ["/twitter-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geist.variable} ${geistMono.variable}`}
    >
      <head>
        {/* Preconnect to critical domains */}
        <link rel="preconnect" href="https://api.healthnet.et" />
        <link rel="dns-prefetch" href="https://api.healthnet.et" />

        {/* Security headers (partial) */}
        <meta httpEquiv="Content-Security-Policy" content="default-src 'self'; script-src 'self' 'unsafe-inline' https://vercel.live; style-src 'self' 'unsafe-inline';" />
        <meta httpEquiv="X-Content-Type-Options" content="nosniff" />

        {/* PWA manifest for offline capability */}
        <link rel="manifest" href="/manifest.json" />

        {/* Theme color for mobile browsers */}
        <meta name="theme-color" content="#007acc" media="(prefers-color-scheme: light)" />
        <meta name="theme-color" content="#0a0a0a" media="(prefers-color-scheme: dark)" />
      </head>
      <body className={`${geist.className} antialiased bg-background text-foreground min-h-screen`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <ErrorBoundary
            fallback={
              <div className="min-h-screen flex items-center justify-center p-4">
                <div className="text-center max-w-2xl">
                  <h1 className="text-2xl font-bold mb-2">System Temporarily Unavailable</h1>
                  <p className="text-muted-foreground mb-6">
                    The HealthNet system is experiencing technical difficulties.
                    Please try again in a few minutes or contact emergency support.
                  </p>
                  <RetryButton />
                </div>
              </div>
            }
          >
            <Suspense fallback={<NationalLoader />}>
              <AuthProvider>
                <LanguageProvider defaultLanguage="en" supportedLanguages={["en", "am", "om", "ti"]}>
                  <QueryProvider>
                    <AppSessionTimeout>
                      {children}
                    </AppSessionTimeout>
                  </QueryProvider>
                </LanguageProvider>
              </AuthProvider>
            </Suspense>
          </ErrorBoundary>
          <ModeToggle className="fixed bottom-4 right-4 z-50 print:hidden" />
        </ThemeProvider>

        {/* Conditionally render analytics only on public pages */}
        <AnalyticsWrapper />

        {/* Emergency override for national alerts */}
        <EmergencyOverride />
      </body>
    </html>
  )
}

// Conditional analytics wrapper
function AnalyticsWrapper() {
  const isPublicPage = true; // Replace with actual logic
  const isDevelopment = process.env.NODE_ENV === 'development';

  if (isDevelopment || !isPublicPage) {
    return null;
  }

  return <Analytics />;
}

// Emergency override component for national crises
function EmergencyOverride() {
  return (
    <div id="emergency-override" className="hidden">
      {/* Will be populated by national emergency system */}
    </div>
  );
}
