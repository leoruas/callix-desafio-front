/// <reference types="vite/client" />

/** Tipos das variáveis de ambiente do .env, para o TypeScript conhecer `import.meta.env.VITE_*`. */
interface ImportMetaEnv {
  /** URL base da API, ex.: http://localhost:3000/api */
  readonly VITE_API_BASE_URL?: string
  /** Chave pública do projeto PostHog (phc_...). */
  readonly VITE_POSTHOG_KEY?: string
  /** Host do PostHog, ex.: https://us.i.posthog.com */
  readonly VITE_POSTHOG_HOST?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
