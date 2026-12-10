/**
 * Inicialização do PostHog, usado para as feature flags do app.
 *
 * O cliente é iniciado uma única vez, ao carregar o módulo, e entregue ao React
 * pelo PostHogProvider (main.tsx). Ao iniciar, o PostHog busca as flags do
 * usuário; os hooks (ex.: useFeatureFlagEnabled) re-renderizam quando elas chegam.
 *
 * Sem VITE_POSTHOG_KEY o cliente não é iniciado: nenhuma flag é carregada e todas
 * ficam desligadas, então o app funciona normalmente em desenvolvimento sem PostHog.
 */
import posthog from "posthog-js";
import { env } from "@/config/env";

if (env.posthogKey) {
  posthog.init(env.posthogKey, {
    api_host: env.posthogHost,
    // Perfis de pessoa só para usuários identificados: o app não tem login, então evita criar perfis anônimos.
    person_profiles: "identified_only",
  });
}

export { posthog };
