import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import type { ReactNode } from 'react'

interface Props<T> {
  isPending: boolean
  error: Error | null
  data: T | null | undefined
  isEmpty?: (data: T) => boolean
  onRetry?: () => void
  loading: ReactNode
  emptyMessage?: string
  children: (data: T) => ReactNode
}

/**
 * Tratamento comum de carregamento, erro e vazio, para cada seção só precisar
 * desenhar o estado de sucesso. A ordem de prioridade é:
 *   carregando → erro (com botão "Retry") → vazio → conteúdo.
 * `children` é uma função que recebe os dados já garantidamente presentes.
 */
export function SectionState<T>({
  isPending,
  error,
  data,
  isEmpty,
  onRetry,
  loading,
  emptyMessage = 'Nothing to show.',
  children,
}: Props<T>) {
  // 1. Primeira busca em andamento: mostra o esqueleto (skeleton) da seção.
  if (isPending) return <>{loading}</>

  // 2. Falha na busca: mensagem de erro e, se houver, botão para tentar de novo.
  if (error) {
    return (
      <Alert
        severity="error"
        action={
          onRetry && (
            <Button color="inherit" size="small" onClick={onRetry}>
              Retry
            </Button>
          )
        }
      >
        Could not load launches. {error.message}
      </Alert>
    )
  }

  // 3. Sem dados (ou lista vazia, segundo `isEmpty`): mensagem informativa.
  if (data === undefined || data === null || isEmpty?.(data)) {
    return <Alert severity="info">{emptyMessage}</Alert>
  }

  // 4. Sucesso: renderiza o conteúdo com os dados.
  return <>{children(data)}</>
}
