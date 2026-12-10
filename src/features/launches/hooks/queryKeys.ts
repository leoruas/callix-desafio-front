/**
 * Chaves das queries do TanStack Query, centralizadas num só lugar.
 *
 * A chave identifica cada dado no cache: queries com a mesma chave compartilham
 * o resultado, e chaves diferentes ficam em entradas separadas. Começar todas
 * por ['launches'] permite invalidar tudo de lançamentos de uma vez, se preciso.
 */
export const launchKeys = {
  all: ['launches'] as const,
  next: () => [...launchKeys.all, 'next'] as const,
  last: () => [...launchKeys.all, 'last'] as const,
  // O tamanho de página entra na chave: listas com tamanhos diferentes têm páginas diferentes.
  upcoming: (pageSize: number) => [...launchKeys.all, 'upcoming', { pageSize }] as const,
  previous: (pageSize: number) => [...launchKeys.all, 'previous', { pageSize }] as const,
}
