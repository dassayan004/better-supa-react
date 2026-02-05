import AuthGuard from '@/components/auth-guard'
import { createFileRoute, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/_app')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <AuthGuard>
      <Outlet />
    </AuthGuard>
  )
}
