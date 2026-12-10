import Chip, { type ChipProps } from '@mui/material/Chip'
import type { LaunchStatus } from '../types'

/** Cor do chip para cada situação: verde = ok, amarelo = atenção, vermelho = falha. */
const colorByAbbrev: Record<string, ChipProps['color']> = {
  Go: 'success',
  Success: 'success',
  TBD: 'default',
  TBC: 'info',
  Hold: 'warning',
  'In Flight': 'primary',
  'Partial Failure': 'warning',
  Failure: 'error',
}

interface Props {
  status: LaunchStatus
  size?: ChipProps['size']
}

/** Chip com a sigla da situação (Go, TBD, Success...); o nome completo aparece no tooltip. */
export function LaunchStatusChip({ status, size = 'small' }: Props) {
  return (
    <Chip
      label={status.abbrev}
      title={status.name}
      // Siglas desconhecidas usam a cor neutra.
      color={colorByAbbrev[status.abbrev] ?? 'default'}
      size={size}
      variant="outlined"
    />
  )
}
