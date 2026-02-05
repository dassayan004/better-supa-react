'use client'

import { createContext, useContext, type ReactNode } from 'react'
import { authClient } from '../lib/auth-client'

export interface AuthContextType {
  session: ReturnType<typeof authClient.useSession>['data']
  isLoggedIn: () => boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const { data: session } = authClient.useSession()
  const isLoggedIn = () => session !== null

  return (
    <AuthContext.Provider value={{ session, isLoggedIn }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
