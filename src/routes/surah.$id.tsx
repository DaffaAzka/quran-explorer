import { fetchAllAyahBySurahId } from '#/api/quran'
import {
  QueryClient,
  QueryClientProvider,
  useQuery,
} from '@tanstack/react-query'
import { createFileRoute, Link } from '@tanstack/react-router'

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

export const Route = createFileRoute('/surah/$id')({
  component: RouteComponent,
})

function RouteComponent() {
  const { id } = Route.useParams()
  const queryClient = new QueryClient()
  return (
    <QueryClientProvider client={queryClient}>
      <div className="flex flex-col gap-4">
        <AyahList id={id} />

        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious
                href={
                  Number.parseInt(id) !== 1
                    ? `/surah/${Number.parseInt(id) - 1}`
                    : `/surah/${id}`
                }
              />
            </PaginationItem>
            <PaginationItem>
              <PaginationLink>{id}</PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationNext
                href={
                  Number.parseInt(id) !== 114
                    ? `/surah/${Number.parseInt(id) + 1}`
                    : `/surah/${id}`
                }
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>
    </QueryClientProvider>
  )
}

function AyahList({ id }: { id: string }) {
  const { data, isLoading } = useQuery({
    queryKey: ['ayah'],
    queryFn: () => fetchAllAyahBySurahId(id),
  })

  if (isLoading) return <div>Loading...</div>
  return (
    <div className='flex flex-col gap-8'>
      {data?.surah && (
        <>
          <div className="flex flex-col gap-1 justify-center text-center">
            <h1 className="text-3xl">{data?.surah.name_transliteration}</h1>
            <p className="text-md">{data?.surah.name_latin}</p>
          </div>
        </>
      )}

      <div className="flex flex-col gap-12">
        {data?.data.map((e) => (
          <div className="flex flex-col gap-4 justify-end text-end" key={e.id}>
            <h1 className="text-2xl text-black leading-14">{e.text_uthmani}</h1>
            <p className="text-sm">{e.translation}</p>
            <hr className="border-b" />
          </div>
        ))}
      </div>
    </div>
  )
}
