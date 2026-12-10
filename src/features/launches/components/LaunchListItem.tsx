import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import type { Launch } from '../types'
import { LaunchMeta } from './LaunchMeta'
import { LaunchStatusChip } from './LaunchStatusChip'

/** Card compacto de um lançamento nas listas (sem imagem, para a grade ficar leve). */
export function LaunchListItem({ launch }: { launch: Launch }) {
  return (
    <Card component="article" sx={{ height: '100%' }}>
      <CardContent>
        <Stack spacing={1.5}>
          <Stack direction="row" spacing={1} sx={{ justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <Typography variant="subtitle1" component="h3" sx={{ fontWeight: 600 }}>
              {/* Mostra o nome da missão; sem missão, usa o nome completo do lançamento. */}
              {launch.missionName ?? launch.name}
            </Typography>
            <LaunchStatusChip status={launch.status} />
          </Stack>
          <LaunchMeta launch={launch} />
        </Stack>
      </CardContent>
    </Card>
  )
}
