import { useAuth } from '@/lib/auth-provider'
import { createFileRoute, Outlet, useRouter } from '@tanstack/react-router'
import { useEffect } from 'react'

export const Route = createFileRoute('/_auth')({
  component: RouteComponent,
})

function RouteComponent() {
  const router = useRouter()
  const isLoggedIn = useAuth().isLoggedIn()
  useEffect(() => {
    if (isLoggedIn) {
      router.navigate({ to: '/streams' })
    }
  }, [isLoggedIn, router])

  return (
    <>
      <Outlet />
    </>
  )
}
