// src/api/quran.ts
import type { Surah } from '#/lib/types'
import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:8080',
  timeout: 10000,
})

export default async function fetchAllSurah(): Promise<Surah[]> {
  try {
    const response = await api.get<{
      data: Surah[]
    }>('/surah')
    return response.data.data
  } catch (error) {
    console.error('Error fetch surah:', error)
    return Promise.reject(error)
  }
}
