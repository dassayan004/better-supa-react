import { useAuth } from '@/lib/auth-provider'
import { useRouter } from '@tanstack/react-router'
import { useEffect } from 'react'

type AuthGuardProps = React.PropsWithChildren

const AuthGuard: React.FC<AuthGuardProps> = ({ children }) => {
  const { isLoggedIn } = useAuth()
  const router = useRouter()
  const isLogged = isLoggedIn()
  useEffect(() => {
    if (isLogged) {
      router.navigate({ to: '/streams' }) // redirect logged-in users to stream
    } else {
      router.navigate({ to: '/signin' }) // redirect non-logged-in users to signin
    }
  }, [isLogged, router])

  return <>{children}</>
}

export default AuthGuard
