import { createFileRoute, Outlet, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('/_auth')({
  component: RouteComponent,
  beforeLoad: async ({ context }) => {
    const { session } = context.auth

    // Redirect logged-in users to streams
    if (session?.user) throw redirect({ to: '/streams' })
  },
})

function RouteComponent() {
  return <Outlet />
}
