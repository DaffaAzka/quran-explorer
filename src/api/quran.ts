import type { Ayah, AyahResponse, Surah } from '#/lib/types'
import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:8080',
  timeout: 10000,
})

export async function fetchAllSurah(): Promise<Surah[]> {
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

export async function fetchAllAyahBySurahId(id: string): Promise<AyahResponse> {
  try {
    const surah = await api.get<{ data: Surah }>('/surah/' + id)
    const totalAyah = surah.data.data.number_of_ayahs

    const requests = []
    for (let index = 1; index <= totalAyah; index++) {
      requests.push(api.get<Ayah>(`/surah/${id}/ayah/${index}?lang=id`))
    }

    const results = await Promise.all(requests)

    return {
      surah: surah.data.data,
      data: results.map((res) => res.data),
    }
  } catch (error) {
    console.error('Error fetch ayah:', error)
    return Promise.reject(error)
  }
}
