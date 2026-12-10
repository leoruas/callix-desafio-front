import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Skeleton from '@mui/material/Skeleton'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import type { UseInfiniteQueryResult } from '@tanstack/react-query'
import type { LoadedLaunches } from '../hooks/useLaunches'
import { LaunchListItem } from './LaunchListItem'
import { SectionState } from './SectionState'

interface Props {
  /** Título da seção, ex.: "Upcoming launches". */
  title: string
  /** Resultado de useUpcomingLaunches/usePreviousLaunches: dados, estados e `fetchNextPage`. */
  query: UseInfiniteQueryResult<LoadedLaunches>
  emptyMessage: string
  /** Quantos cards-esqueleto mostrar enquanto carrega. */
  skeletonCount?: number
}

/** Grade responsiva: 1 coluna no celular, 2 em telas médias e 4 em telas grandes. */
const gridSx = {
  display: 'grid',
  gap: 2,
  gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(4, 1fr)' },
} as const

/**
 * Seção com uma lista paginada de lançamentos e o botão "Load more".
 *
 * Fluxo do "Load more":
 *   1. O clique chama `fetchNextPage`, que busca a próxima página na API (offset seguinte).
 *   2. Enquanto carrega (`isFetchingNextPage`), o botão gira e aparecem cards-esqueleto no fim da grade.
 *   3. A nova página é somada às anteriores (ver flattenPages em useLaunches.ts).
 *   4. Quando não há mais páginas (`hasNextPage` = false), o botão some.
 */
export function LaunchList({ title, query, emptyMessage, skeletonCount = 4 }: Props) {
  // Estados e ação da paginação, fornecidos pelo useInfiniteQuery.
  const { hasNextPage, isFetchingNextPage, isFetchNextPageError, fetchNextPage } = query

  return (
    <Stack component="section" spacing={2}>
      <Typography variant="h5" component="h2">
        {title}
      </Typography>
      <SectionState
        isPending={query.isPending}
        // Erro só no "Load more" não substitui a lista: as páginas já carregadas continuam e o aviso aparece abaixo.
        error={isFetchNextPageError ? null : query.error}
        data={query.data}
        isEmpty={({ launches }) => launches.length === 0}
        onRetry={() => void query.refetch()}
        emptyMessage={emptyMessage}
        loading={
          <Box sx={gridSx}>
            {Array.from({ length: skeletonCount }, (_, i) => (
              <Skeleton key={i} variant="rounded" height={140} />
            ))}
          </Box>
        }
      >
        {/* Estado de sucesso: a grade, o eventual erro do "Load more" e o rodapé com o botão. */}
        {({ launches, total }) => (
          <Stack spacing={2}>
            <Box sx={gridSx}>
              {launches.map((launch) => (
                <LaunchListItem key={launch.id} launch={launch} />
              ))}
              {/* Esqueletos no fim da grade enquanto a próxima página chega. */}
              {isFetchingNextPage &&
                Array.from({ length: skeletonCount }, (_, i) => (
                  <Skeleton key={`loading-${i}`} variant="rounded" height={140} />
                ))}
            </Box>

            {/* Falha só no "Load more": avisa aqui, sem esconder o que já foi carregado. */}
            {isFetchNextPageError && (
              <Alert severity="error">Could not load more launches. {query.error?.message}</Alert>
            )}

            <Stack direction="row" spacing={2} sx={{ alignItems: 'center', justifyContent: 'center' }}>
              <Typography variant="body2" color="text.secondary">
                Showing {launches.length} of {total}
              </Typography>
              {/* Botão só existe enquanto houver mais páginas; vira "Try again" após uma falha. */}
              {hasNextPage && (
                <Button
                  variant="outlined"
                  loading={isFetchingNextPage}
                  onClick={() => void fetchNextPage()}
                >
                  {isFetchNextPageError ? 'Try again' : 'Load more'}
                </Button>
              )}
            </Stack>
          </Stack>
        )}
      </SectionState>
    </Stack>
  )
}
