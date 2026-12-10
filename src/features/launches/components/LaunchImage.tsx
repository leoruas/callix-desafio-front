import RocketLaunchIcon from '@mui/icons-material/RocketLaunch'
import Box from '@mui/material/Box'

/** Imagem do lançamento, ou um placeholder com degradê e ícone quando a API não tem imagem. */
export function LaunchImage({ src, alt, height }: { src: string | null; alt: string; height: number }) {
  // Com imagem: preenche a largura e recorta (objectFit: cover) para manter a altura fixa.
  if (src) {
    return <Box component="img" src={src} alt={alt} sx={{ width: '100%', height, objectFit: 'cover', display: 'block' }} />
  }
  // Sem imagem: role/aria-label mantêm o texto alternativo para leitores de tela.
  return (
    <Box
      role="img"
      aria-label={alt}
      sx={{
        height,
        display: 'grid',
        placeItems: 'center',
        background: 'linear-gradient(135deg, #1a2340 0%, #0b0f1a 60%, #2a1a10 100%)',
        color: 'rgba(255,255,255,0.25)',
      }}
    >
      <RocketLaunchIcon sx={{ fontSize: height / 2.5 }} />
    </Box>
  )
}
