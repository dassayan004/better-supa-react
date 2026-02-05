import AuthGuard from '@/components/auth-guard'
import { createFileRoute, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/_auth')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <AuthGuard>
      <Outlet />
    </AuthGuard>
  )
}
