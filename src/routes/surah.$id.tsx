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
    <div>
      <div className="flex flex-col gap-4">
        {data?.map((e) => (
          <Card key={e.id}>
            <CardContent className="flex-col flex gap-2 justify-end content-end text-end py-2">
              <CardTitle>{e.text_uthmani}</CardTitle>
              <CardDescription>{e.translation}</CardDescription>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
