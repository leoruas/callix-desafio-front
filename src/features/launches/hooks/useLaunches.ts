/**
 * Hooks que ligam os componentes à camada de dados via TanStack Query.
 *
 * Cada hook cuida de buscar, guardar em cache, repetir em caso de erro e
 * expor os estados (isPending, error, data...) que os componentes exibem.
 */
import { type InfiniteData, useInfiniteQuery, useQuery } from '@tanstack/react-query'
import { launchesService, type LaunchPage, type PageParams, type RequestOptions } from '../api/launchesService'
import type { Launch } from '../types'
import { launchKeys } from './queryKeys'

/** Quantos lançamentos cada página (cada clique em "Load more") traz. */
const DEFAULT_PAGE_SIZE = 25

/** Todas as páginas já carregadas, juntas numa lista só. */
export interface LoadedLaunches {
  launches: Launch[]
  total: number
}

/** Próximo lançamento. */
export function useNextLaunch() {
  return useQuery({
    queryKey: launchKeys.next(),
    queryFn: ({ signal }) => launchesService.getNextLaunch({ signal }),
    // Mantém a contagem regressiva atualizada: as datas de lançamento mudam com frequência.
    refetchInterval: 60 * 1000,
    staleTime: 60 * 1000,
  })
}

/** Último lançamento. Usa as regras padrão de cache (lib/queryClient.ts). */
export function useLastLaunch() {
  return useQuery({
    queryKey: launchKeys.last(),
    queryFn: ({ signal }) => launchesService.getLastLaunch({ signal }),
  })
}

/**
 * Junta as páginas carregadas numa lista única para os componentes.
 * As páginas são buscadas em momentos diferentes, então um lançamento pode mudar
 * de posição entre elas (ex.: a data foi alterada) e aparecer duas vezes: fica
 * só a primeira ocorrência, o que também evita keys duplicadas no React.
 */
function flattenPages(data: InfiniteData<LaunchPage, number>): LoadedLaunches {
  const seen = new Set<string>()
  const launches = data.pages
    .flatMap((page) => page.launches)
    .filter((launch) => !seen.has(launch.id) && seen.add(launch.id))
  // O total mais recente é o da última página buscada.
  return { launches, total: data.pages.at(-1)?.total ?? launches.length }
}

/**
 * Lista paginada com "carregar mais" (useInfiniteQuery):
 * - A primeira página começa no offset 0 (`initialPageParam`).
 * - Ao chamar `fetchNextPage`, o próximo offset vem de `getNextPageParam`;
 *   `undefined` indica que não há mais páginas (`hasNextPage` fica false).
 * - `select` entrega aos componentes a lista já achatada, em vez das páginas separadas.
 */
function useLaunchPages(
  queryKey: readonly unknown[],
  fetchPage: (page: PageParams, options: RequestOptions) => Promise<LaunchPage>,
  pageSize: number,
) {
  return useInfiniteQuery({
    queryKey,
    // `pageParam` é o offset da página a buscar.
    queryFn: ({ pageParam, signal }) => fetchPage({ offset: pageParam, limit: pageSize }, { signal }),
    initialPageParam: 0,
    getNextPageParam: (lastPage) => lastPage.nextOffset ?? undefined,
    select: flattenPages,
  })
}

/** Próximos lançamentos, paginados. */
export function useUpcomingLaunches(pageSize = DEFAULT_PAGE_SIZE) {
  return useLaunchPages(
    launchKeys.upcoming(pageSize),
    (page, options) => launchesService.getUpcomingLaunches(page, options),
    pageSize,
  )
}

/** Lançamentos passados, paginados. */
export function usePreviousLaunches(pageSize = DEFAULT_PAGE_SIZE) {
  return useLaunchPages(
    launchKeys.previous(pageSize),
    (page, options) => launchesService.getPreviousLaunches(page, options),
    pageSize,
  )
}
