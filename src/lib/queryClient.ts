/**
 * Cliente do TanStack Query: guarda em cache as respostas da API e controla
 * quando buscar de novo. Estas são as regras padrão; cada hook pode sobrescrevê-las
 * (ex.: useNextLaunch atualiza a cada minuto).
 */
import { QueryClient } from '@tanstack/react-query'

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Dados são considerados atuais por 5 minutos: nesse tempo, nada é buscado de novo.
      staleTime: 5 * 60 * 1000,
      // Em caso de erro, tenta mais uma vez antes de mostrar a mensagem de erro.
      retry: 1,
      // Não busca de novo só porque o usuário voltou para a aba.
      refetchOnWindowFocus: false,
    },
  },
})
