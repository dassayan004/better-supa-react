import { api } from '@/lib/http-api'
import type { Streams } from '@/types/streams'

export async function getStreams() {
  const { data } = await api.get<Streams[]>('/stream')
  return data
}
