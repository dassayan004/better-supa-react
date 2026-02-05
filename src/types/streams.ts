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
