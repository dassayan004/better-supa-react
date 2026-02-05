import { createFileRoute, Outlet, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('/_app')({
  component: RouteComponent,
  beforeLoad: async ({ context }) => {
    const { session, isLoading } = context.auth

    // Suspend while session is loading
    if (isLoading) {
      return new Promise(() => {})
    }

    // If no session or user, redirect to signin
    if (!session?.user) {
      throw redirect({ to: '/signin' })
    }

    // Return user safely
    return { user: session.user }
  },
})

function RouteComponent() {
  return <Outlet />
}
