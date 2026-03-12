import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { createFileRoute, Link } from '@tanstack/react-router'
import { fetchAllSurah } from '#/api/quran'
import { useQuery } from '@tanstack/react-query'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination'

import { useState } from 'react'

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
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 9

  const { data, isLoading, error } = useQuery({
    queryKey: ['surah'],
    queryFn: fetchAllSurah,
  })

  if (isLoading) return <div>Loading...</div>
  if (!data) return <div>No data</div>

  const totalPages = Math.ceil(data.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const currentData = data.slice(startIndex, endIndex)

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {currentData.map((surah) => (
          <Link key={surah.id} to={`/surah/` + surah.id}>
            <Card>
              <CardHeader>
                <CardTitle>{surah.name_transliteration}</CardTitle>
                <CardDescription>{surah.revelation_type}</CardDescription>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>

      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            />
          </PaginationItem>
          <PaginationItem>{currentPage + '/' + totalPages}</PaginationItem>
          <PaginationItem>
            <PaginationNext
              onClick={() => setCurrentPage((p) => Math.max(1, p + 1))}
            />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  )
}
