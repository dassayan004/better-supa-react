import { api } from '@/lib/http-api'
import type { SessionResponse, Streams } from '@/types/streams'

export async function getStreams() {
  const { data } = await api.get<Streams[]>('/stream')
  return data
}
export async function getUser() {
  const { data } = await api.get<SessionResponse>('/users/session')
  return data
}
