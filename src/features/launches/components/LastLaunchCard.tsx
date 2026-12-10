import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Skeleton from '@mui/material/Skeleton'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { useFeatureFlagEnabled } from '@posthog/react'
import { featureFlags } from '@/config/featureFlags'
import { useLastLaunch } from '../hooks/useLaunches'
import { LaunchImage } from './LaunchImage'
import { LaunchMeta } from './LaunchMeta'
import { LaunchStatusChip } from './LaunchStatusChip'
import { SectionState } from './SectionState'

/**
 * Card do último lançamento realizado: imagem (se a flag "show-image" estiver ligada), resultado (Success, Failure...),
 * informações e descrição da missão.
 */
export function LastLaunchCard() {
  const { data, isPending, error, refetch } = useLastLaunch()
  // Feature flag do PostHog: a imagem só aparece com "show-image" ligada.
  // O padrão `false` também vale enquanto as flags ainda estão carregando ou sem PostHog configurado.
  const showImage = useFeatureFlagEnabled(featureFlags.showImage, false)

  return (
    <Card sx={{ height: '100%' }}>
      <SectionState
        isPending={isPending}
        error={error}
        data={data}
        onRetry={() => void refetch()}
        emptyMessage="No previous launch found."
        // Esqueleto com o mesmo formato do card, para a página não "pular" ao carregar.
        loading={
          <>
            {showImage && <Skeleton variant="rectangular" height={180} />}
            <CardContent>
              <Skeleton width="40%" />
              <Skeleton width="80%" height={40} />
              <Skeleton width="60%" />
            </CardContent>
          </>
        }
      >
        {(launch) => (
          <>
            {showImage && <LaunchImage src={launch.imageUrl} alt={launch.name} height={180} />}
            <CardContent>
              <Stack spacing={2}>
                <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography variant="overline" color="primary">
                    Last launch
                  </Typography>
                  <LaunchStatusChip status={launch.status} />
                </Stack>
                <Typography variant="h5" component="h2">
                  {launch.missionName ?? launch.name}
                </Typography>
                <LaunchMeta launch={launch} />
                {launch.missionDescription && (
                  <Typography variant="body2" color="text.secondary">
                    {launch.missionDescription}
                  </Typography>
                )}
              </Stack>
            </CardContent>
          </>
        )}
      </SectionState>
    </Card>
  )
}
