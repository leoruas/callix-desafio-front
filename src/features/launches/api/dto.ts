/**
 * Tipos de transporte: o formato JSON que chega da API (callix-desafio-api).
 *
 * É um subconjunto do payload de /launches da Launch Library 2, que a API
 * repassa já enxuto. Se o contrato da API mudar, altere só estes tipos e
 * `mappers.ts`; os componentes usam o modelo de `types.ts` e não são afetados.
 */
export interface LaunchStatusDto {
  id: number
  name: string
  abbrev: string
  description?: string
}

export interface LaunchDto {
  id: string
  name: string
  net: string
  status: LaunchStatusDto
  /** A LL2 já enviou a imagem como string e hoje envia como objeto; os dois formatos são aceitos. */
  image?: string | { image_url: string } | null
  launch_service_provider: { id: number; name: string }
  rocket: { id: number; configuration: { id: number; name: string; full_name?: string } }
  mission: { id: number; name: string; description: string | null; type?: string } | null
  pad: { id: number; name: string; location: { id: number; name: string } }
}

/** Envelope das listas paginadas devolvidas pela API. */
export interface PaginatedDto<T> {
  /** Total de itens da lista (não só desta página). */
  count: number
  results: T[]
}
