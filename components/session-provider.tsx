'use client'

import { SessionProvider as NextAuthSessionProvider } from 'next-auth/react'
import { ReactNode } from 'react'
import { mockSession } from '@/lib/mock-session'

interface SessionProviderProps {
  children: ReactNode
}

export function SessionProvider({ children }: SessionProviderProps) {
  // Check if we should use mock session (iframe/v0 preview mode)
  const useMockSession = process.env.NEXT_PUBLIC_MOCK_AUTH === 'true'
  
  if (useMockSession) {
    // Provide mock session directly via NextAuth SessionProvider
    return (
      <NextAuthSessionProvider session={mockSession}>
        {children}
      </NextAuthSessionProvider>
    )
  }
  
  return <NextAuthSessionProvider>{children}</NextAuthSessionProvider>
}
