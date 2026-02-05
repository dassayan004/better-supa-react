import axios from 'axios'
const baseURL = import.meta.env.DEV ? '/api' : ''
export const api = axios.create({
  baseURL: baseURL,
  withCredentials: true,
})
