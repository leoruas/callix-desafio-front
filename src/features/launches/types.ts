/**
 * Modelo de domínio do app: o formato de lançamento que os componentes usam.
 *
 * Os componentes dependem só destes tipos, nunca dos DTOs da API (api/dto.ts).
 * Assim, se o contrato do backend mudar, a mudança fica restrita aos mappers
 * (api/mappers.ts) e nenhum componente precisa ser alterado.
 */

/** Siglas de situação conhecidas da Launch Library 2. */
export type LaunchStatusAbbrev =
  | 'Go'
  | 'TBD'
  | 'TBC'
  | 'Success'
  | 'Failure'
  | 'Partial Failure'
  | 'Hold'
  | 'In Flight'

export interface LaunchStatus {
  /** Sigla exibida no chip. Aceita `string` para não quebrar se a LL2 criar uma sigla nova. */
  abbrev: LaunchStatusAbbrev | string
  /** Nome completo, mostrado no tooltip do chip. */
  name: string
}

export interface Launch {
  id: string
  /** Nome completo na LL2, ex.: "Falcon 9 Block 5 | Starlink Group 15-21". */
  name: string
  missionName: string | null
  missionDescription: string | null
  /** Data prevista "No Earlier Than" (não antes de), ISO 8601. */
  net: string
  status: LaunchStatus
  rocketName: string
  providerName: string
  padName: string
  location: string
  /** null quando não há imagem: o componente mostra um placeholder. */
  imageUrl: string | null
}
