import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import fetchAllSurah from '#/api/quran'
import { useQuery } from '@tanstack/react-query'

export const Route = createFileRoute('/')({ component: App })

function App() {
  const queryClient = new QueryClient()

  return (
    <QueryClientProvider client={queryClient}>
      <SurahList />
    </QueryClientProvider>
  )
}

function SurahList() {
  const query = useQuery({
    queryKey: ['surah'],
    queryFn: fetchAllSurah,
  })

  if (query.isLoading) return <div>Loading...</div>
  return (
    <div>
      {query.data?.map((surah) => (
        <p key={surah.id}>{surah.name_latin}</p>
      ))}
    </div>
  )
}
