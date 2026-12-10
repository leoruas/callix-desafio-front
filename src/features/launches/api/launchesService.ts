/**
 * Camada de dados de lançamentos: busca na API (callix-desafio-api) e converte
 * as respostas para o modelo do app.
 *
 * Fluxo de cada chamada: httpGet (requisição) → DTO (formato da API) → mapper → Launch.
 * Os hooks (hooks/useLaunches.ts) são o único lugar que usa este serviço.
 */
import { httpGet } from '@/lib/httpClient'
import type { Launch } from '../types'
import type { LaunchDto, PaginatedDto } from './dto'
import { mapLaunch, mapLaunchPage } from './mappers'

export interface RequestOptions {
  /** Sinal de cancelamento repassado pelo TanStack Query. */
  signal?: AbortSignal
}

/** Qual página buscar: a partir de qual posição (`offset`) e quantos itens (`limit`). */
export interface PageParams {
  offset: number
  limit: number
}

/** Uma página de uma lista de lançamentos. `nextOffset` é null quando não há mais nada para carregar. */
export interface LaunchPage {
  launches: Launch[]
  total: number
  nextOffset: number | null
}

/** Endpoints da API (relativos a VITE_API_BASE_URL, que já inclui /api). */
const endpoints = {
  next: '/launches/next',
  last: '/launches/last',
  upcoming: '/launches/upcoming',
  previous: '/launches/previous',
} as const

/** Busca uma página de uma lista paginada, enviando `offset` e `limit` na query string. */
async function getPage(
  path: string,
  { offset, limit }: PageParams,
  { signal }: RequestOptions = {},
): Promise<LaunchPage> {
  const page = await httpGet<PaginatedDto<LaunchDto>>(path, { params: { offset, limit }, signal })
  return mapLaunchPage(page, offset)
}

export const launchesService = {
  /** Próximo lançamento, ou null se não houver nenhum agendado. */
  async getNextLaunch({ signal }: RequestOptions = {}): Promise<Launch | null> {
    const dto = await httpGet<LaunchDto | null>(endpoints.next, { signal })
    return dto ? mapLaunch(dto) : null
  },

  /** Último lançamento realizado, ou null. */
  async getLastLaunch({ signal }: RequestOptions = {}): Promise<Launch | null> {
    const dto = await httpGet<LaunchDto | null>(endpoints.last, { signal })
    return dto ? mapLaunch(dto) : null
  },

  // Listas: uma página por chamada; o botão "Load more" pede as páginas seguintes.

  /** Uma página dos próximos lançamentos (do mais cedo para o mais tarde). */
  getUpcomingLaunches: (page: PageParams, options?: RequestOptions) =>
    getPage(endpoints.upcoming, page, options),

  /** Uma página dos lançamentos passados (do mais recente para o mais antigo). */
  getPreviousLaunches: (page: PageParams, options?: RequestOptions) =>
    getPage(endpoints.previous, page, options),
}
