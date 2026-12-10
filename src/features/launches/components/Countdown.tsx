import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { useCountdown } from '../hooks/useCountdown'

/** Completa com zero à esquerda: 5 → "05". */
const pad = (n: number) => n.toString().padStart(2, '0')

/** Contagem regressiva (T-) até o lançamento; vira T+ depois que a data passa. */
export function Countdown({ target }: { target: string }) {
  const countdown = useCountdown(target)
  // Data ausente ou inválida: não mostra nada.
  if (!countdown) return null

  const units = [
    { label: 'Days', value: pad(countdown.days) },
    { label: 'Hours', value: pad(countdown.hours) },
    { label: 'Minutes', value: pad(countdown.minutes) },
    { label: 'Seconds', value: pad(countdown.seconds) },
  ]

  return (
    // aria-live="off": evita que leitores de tela anunciem o número a cada segundo.
    // tabular-nums: dígitos de largura fixa, para o texto não "tremer" ao mudar.
    <Stack direction="row" spacing={{ xs: 1, sm: 2 }} sx={{ alignItems: 'baseline' }} aria-live="off">
      <Typography variant="h4" component="span" color="secondary" sx={{ fontVariantNumeric: 'tabular-nums' }}>
        {countdown.isPast ? 'T+' : 'T-'}
      </Typography>
      {units.map((unit) => (
        <Box key={unit.label} sx={{ textAlign: 'center', minWidth: { xs: 48, sm: 64 } }}>
          <Typography variant="h4" component="span" sx={{ fontVariantNumeric: 'tabular-nums', display: 'block' }}>
            {unit.value}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {unit.label}
          </Typography>
        </Box>
      ))}
    </Stack>
  )
}
