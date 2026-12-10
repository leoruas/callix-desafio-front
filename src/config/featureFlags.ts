/**
 * Nomes das feature flags cadastradas no PostHog.
 * Centralizados aqui para evitar strings soltas (e erros de digitação) pelo código.
 */
export const featureFlags = {
  /** Mostra a imagem nos cards de próximo e último lançamento. */
  showImage: 'show-image',
} as const
