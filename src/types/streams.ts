export interface Streams {
  id: string
  rtspUrl: string
  createdAt: string
  status: 'RUNNING' | 'STOPPED' | 'FAILED'
  chunks: Chunks[]
}
export interface Chunks {
  duration: number
  id: string
  createdAt: Date
  streamId: string
  filePath: string
  sizeBytes: number
}

export interface SessionResponse {
  session: Session
}

export interface Session {
  session: BaseSession
  user: User
}

export interface BaseSession {
  expiresAt: string
  token: string
  createdAt: string
  updatedAt: string
  ipAddress: string
  userAgent: string
  userId: string
  id: string
}

export interface User {
  name: string
  email: string
  emailVerified: boolean
  image: string
  createdAt: string
  updatedAt: string
  id: string
}
