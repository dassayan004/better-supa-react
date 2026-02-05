import { createAuthClient } from 'better-auth/react'

export const authClient = createAuthClient()

export function isLoggedIn() {
  return authClient.getSession() !== null
}
