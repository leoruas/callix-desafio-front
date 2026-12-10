/**
 * Tema visual do Material UI: modo escuro com azul (primary) e laranja (secondary).
 * Aplicado a todo o app pelo ThemeProvider em main.tsx.
 */
import { createTheme } from '@mui/material/styles'

export const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#5b8def' },
    secondary: { main: '#ff8a3d' },
    background: { default: '#0b0f1a', paper: '#121828' },
  },
  // Arredondamento padrão de cards, botões e chips.
  shape: { borderRadius: 12 },
  typography: {
    fontFamily: 'Roboto, system-ui, sans-serif',
    h1: { fontWeight: 700 },
    h4: { fontWeight: 700 },
    h5: { fontWeight: 600 },
  },
  components: {
    // Todos os cards ganham borda sutil; `backgroundImage: none` remove o
    // degradê que o MUI aplica a superfícies no modo escuro.
    MuiCard: {
      styleOverrides: {
        root: { border: '1px solid rgba(255,255,255,0.08)', backgroundImage: 'none' },
      },
    },
  },
})
