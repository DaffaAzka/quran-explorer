export type Surah = {
  id: number
  number: number
  name_arabic: string
  name_latin: string
  name_transliteration: string
  number_of_ayahs: number
  revelation_type: string
}

export type SurahInfo = {
  id: number
  name_latin: string
}

export type Ayah = {
  id: number
  juz: number
  number_in_surah: number
  revelation_type: string
  sajda: boolean | null
  surah_id: number
  surah_info: SurahInfo
  text_uthmani: string
  translation: string
}

export type AyahResponse = {
  data: Ayah[]
  surah: Surah
}
