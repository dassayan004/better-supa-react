import { getUser } from '@/functions/streams'
import { useQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_app/profile/')({
  component: RouteComponent,
})

function RouteComponent() {
  const { data } = useQuery({
    queryKey: ['user'],
    queryFn: () => getUser(),
  })
  return <div>{JSON.stringify(data?.session.session)}</div>
}
