'use client'

import { usePathname } from 'next/navigation'

export default function MainContentWrapper({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const isLoginPage = pathname === '/login'

  return (
    <main
      id="main-content"
      className={
        isLoginPage
          ? 'flex-1 min-h-screen'
          : 'flex-1 min-h-screen md:ml-20 lg:ml-64 pb-20 md:pb-0 pt-16 md:pt-0 focus:outline-none'
      }
      tabIndex={-1}
    >
      {children}
    </main>
  )
}
