import type { Metadata } from 'next'
import './globals.css'
import Sidebar from '@/components/Sidebar'
import { NotificationProvider } from '@/context/NotificationContext'
import { getUserProfile } from '@/actions/auth'
import MainContentWrapper from '@/components/MainContentWrapper'

export const metadata: Metadata = {
  title: {
    default: 'LearnFlow — Premium Learning Dashboard',
    template: '%s | LearnFlow',
  },
  description:
    'LearnFlow is a premium AI-powered learning platform for tech-savvy students. Track your progress, unlock achievements, and master new skills faster.',
  keywords: ['learning', 'education', 'react', 'nextjs', 'typescript', 'courses'],
  authors: [{ name: 'LearnFlow Team' }],
  openGraph: {
    title: 'LearnFlow — Premium Learning Dashboard',
    description: 'AI-powered learning platform for modern developers',
    type: 'website',
  },
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const profile = await getUserProfile()

  return (
    <html lang="en" className="dark">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=Inter:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@300,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-inter text-on-surface antialiased min-h-screen bg-background">
        {/* Skip to main content for accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-primary focus:text-white focus:rounded-lg"
        >
          Skip to main content
        </a>

        <NotificationProvider>
          <div className="flex min-h-screen">
            <Sidebar profile={profile} />

            {/* Main Content — dynamic offset for sidebar */}
            <MainContentWrapper>{children}</MainContentWrapper>
          </div>
        </NotificationProvider>
      </body>
    </html>
  )
}

