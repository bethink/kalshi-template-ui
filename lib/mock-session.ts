import { Session } from 'next-auth'

/**
 * Mock session for testing in v0 preview or iframe environments
 * where OAuth authentication is blocked by browser restrictions
 */
export const mockSession: Session = {
  user: {
    id: 'mock-user-v0',
    name: 'V0 Preview User',
    email: 'preview@v0.dev',
    image: 'https://avatar.vercel.sh/preview-user.png',
  },
  expires: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(), // 30 days from now
}
