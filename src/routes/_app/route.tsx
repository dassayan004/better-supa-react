import { createFileRoute, Outlet, useRouter } from '@tanstack/react-router'
import { useAuth } from '@/lib/auth-provider'
import { useEffect } from 'react'

export const Route = createFileRoute('/_app')({
  component: RouteComponent,
})

function RouteComponent() {
  const router = useRouter()
  const isLoggedIn = useAuth().isLoggedIn()
  useEffect(() => {
    if (!isLoggedIn) {
      router.navigate({ to: '/signin' })
    }
  }, [isLoggedIn, router])

  return (
    <>
      This text will show on all sibling and child routes
      <Outlet />
    </>
  )
}
