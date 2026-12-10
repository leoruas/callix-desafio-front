/**
 * Acesso tipado às variáveis de ambiente do Vite (arquivo .env do front).
 *
 * `import.meta.env` só é lido aqui; o resto do app importa `env`.
 */
export const env = {
  /** Endereço da API (callix-desafio-api), incluindo o prefixo /api. */
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL ?? "http://localhost:3000/api",
  /** Chave pública do projeto no PostHog (phc_...). Sem ela, o PostHog não é iniciado. */
  posthogKey: import.meta.env.VITE_POSTHOG_KEY || undefined,
  /** Endereço da instância do PostHog (nuvem US por padrão; EU: https://eu.i.posthog.com). */
  posthogHost: import.meta.env.VITE_POSTHOG_HOST || "https://us.i.posthog.com",
} as const;
