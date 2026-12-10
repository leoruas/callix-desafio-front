/**
 * Cliente HTTP mínimo do front, baseado em `fetch`.
 *
 * Monta a URL a partir de `env.apiBaseUrl`, pede JSON e transforma respostas
 * de erro (status 4xx/5xx) em exceções, que o TanStack Query captura e expõe
 * como `error` para os componentes mostrarem.
 */
import { env } from '@/config/env'

/** Erro de uma requisição à API, com o status HTTP (ex.: 503 quando a LL2 está fora). */
export class ApiError extends Error {
  readonly status: number

  constructor(message: string, status: number) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

type QueryParams = Record<string, string | number | boolean | undefined>

/** Junta URL base + caminho + query string. Parâmetros `undefined` são ignorados. */
function buildUrl(path: string, params?: QueryParams): string {
  // Normaliza as barras para não gerar "//" nem perder a "/" entre base e caminho.
  const base = env.apiBaseUrl.replace(/\/$/, '')
  const url = new URL(`${base}${path.startsWith('/') ? path : `/${path}`}`)
  if (params) {
    for (const [key, value] of Object.entries(params)) {
      if (value !== undefined) url.searchParams.set(key, String(value))
    }
  }
  return url.toString()
}

/**
 * Faz um GET e devolve o JSON já tipado.
 * O `signal` vem do TanStack Query: se a query deixar de ser necessária (ex.: o
 * componente saiu da tela), a requisição é cancelada.
 */
export async function httpGet<T>(
  path: string,
  options: { params?: QueryParams; signal?: AbortSignal } = {},
): Promise<T> {
  const response = await fetch(buildUrl(path, options.params), {
    headers: { Accept: 'application/json' },
    signal: options.signal,
  })

  // `fetch` não lança erro em status 4xx/5xx; é preciso checar `ok` manualmente.
  if (!response.ok) {
    throw new ApiError(`Request failed: ${response.status} ${response.statusText}`, response.status)
  }

  return (await response.json()) as T
}
