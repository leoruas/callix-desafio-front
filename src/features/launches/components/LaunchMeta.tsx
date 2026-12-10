import PlaceIcon from '@mui/icons-material/Place'
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch'
import ScheduleIcon from '@mui/icons-material/Schedule'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import type { ReactNode } from 'react'
import type { Launch } from '../types'
import { formatLaunchDate } from '../utils'

/** Uma linha de informação: ícone + texto, em cor secundária. */
function MetaRow({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <Stack direction="row" spacing={1} sx={{ alignItems: 'center', color: 'text.secondary' }}>
      {icon}
      <Typography variant="body2">{children}</Typography>
    </Stack>
  )
}

/** Informações resumidas de um lançamento: data local, foguete/empresa e local. */
export function LaunchMeta({ launch }: { launch: Launch }) {
  return (
    <Stack spacing={0.5}>
      <MetaRow icon={<ScheduleIcon fontSize="small" />}>{formatLaunchDate(launch.net)}</MetaRow>
      <MetaRow icon={<RocketLaunchIcon fontSize="small" />}>
        {launch.rocketName} · {launch.providerName}
      </MetaRow>
      <MetaRow icon={<PlaceIcon fontSize="small" />}>
        {launch.padName}, {launch.location}
      </MetaRow>
    </Stack>
  )
}
