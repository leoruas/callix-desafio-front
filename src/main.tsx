/**
 * Ponto de entrada do front (carregado pelo index.html).
 *
 * Monta a árvore de providers que o app inteiro usa:
 *   StrictMode          → avisos extras do React em desenvolvimento.
 *   QueryClientProvider → cache e controle das requisições (TanStack Query).
 *   ThemeProvider       → tema visual do Material UI (src/theme/theme.ts).
 *   CssBaseline         → reset de CSS e cores de fundo do tema.
 *   PostHogProvider     → feature flags (ex.: "show-image") via PostHog (src/lib/posthog.ts).
 */

// Fonte Roboto (usada pelo Material UI) nos pesos que o tema utiliza.
import '@fontsource/roboto/300.css'
import '@fontsource/roboto/400.css'
import '@fontsource/roboto/500.css'
import '@fontsource/roboto/700.css'

import CssBaseline from '@mui/material/CssBaseline'
import { ThemeProvider } from '@mui/material/styles'
import { PostHogProvider } from '@posthog/react'
import { QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import { posthog } from './lib/posthog'
import { queryClient } from './lib/queryClient'
import { theme } from './theme/theme'

// Renderiza o app dentro da <div id="root"> do index.html.
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PostHogProvider client={posthog}>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <App />
        </ThemeProvider>
        {/* Painel de inspeção das queries; só aparece em desenvolvimento. */}
        <ReactQueryDevtools initialIsOpen={false} />
      </QueryClientProvider>
    </PostHogProvider>
  </StrictMode>,
)
