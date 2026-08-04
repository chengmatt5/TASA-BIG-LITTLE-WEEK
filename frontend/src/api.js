import axios from 'axios'

const API_BASE = import.meta.env.DEV ? 'http://localhost:4000' : ''

export const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' }
})
