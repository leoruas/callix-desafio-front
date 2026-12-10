import RocketLaunchIcon from '@mui/icons-material/RocketLaunch'
import AppBar from '@mui/material/AppBar'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Stack from '@mui/material/Stack'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'
import { LastLaunchCard } from '../components/LastLaunchCard'
import { LaunchList } from '../components/LaunchList'
import { NextLaunchCard } from '../components/NextLaunchCard'
import { usePreviousLaunches, useUpcomingLaunches } from '../hooks/useLaunches'

/**
 * Página única do app. Layout, de cima para baixo:
 *   - Barra superior com o título.
 *   - Destaques lado a lado: próximo lançamento (com contagem regressiva) e último lançamento.
 *   - Lista paginada de próximos lançamentos.
 *   - Lista paginada de lançamentos passados.
 *
 * Os cards de destaque buscam os próprios dados; as listas recebem a query daqui.
 */
export function LaunchesPage() {
  const upcoming = useUpcomingLaunches()
  const previous = usePreviousLaunches()

  return (
    <>
      {/* Barra fixa no topo, translúcida com desfoque do conteúdo por trás. */}
      <AppBar position="sticky" color="transparent" elevation={0} sx={{ backdropFilter: 'blur(8px)', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
        <Toolbar>
          <RocketLaunchIcon color="secondary" sx={{ mr: 1.5 }} />
          <Typography variant="h6" component="h1" sx={{ flexGrow: 1, fontWeight: 700 }}>
            Rocket Launches
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="xl" sx={{ py: 4 }}>
        <Stack spacing={5}>
          {/* Destaques: empilhados no celular, lado a lado (60% / 40%) a partir de telas médias. */}
          <Box
            sx={{
              display: 'grid',
              gap: 3,
              gridTemplateColumns: { xs: '1fr', md: '3fr 2fr' },
            }}
          >
            <NextLaunchCard />
            <LastLaunchCard />
          </Box>

          <LaunchList title="Upcoming launches" query={upcoming} emptyMessage="No upcoming launches." />
          <LaunchList title="Previous launches" query={previous} emptyMessage="No previous launches." />
        </Stack>
      </Container>
    </>
  )
}
