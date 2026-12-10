# Rocket Launches — Frontend

Página única que mostra os lançamentos da **SpaceX**:

- **Próximo lançamento**: card de destaque com contagem regressiva (T-/T+), situação, foguete, local, e descrição da missão.
- **Último lançamento**: card com o resultado (Success, Failure...) e os detalhes da missão.
- **Próximos lançamentos** e **lançamentos passados**: listas paginadas com botão "Load more".

Os dados vêm da API do desafio ([callix-desafio-api](https://github.com/leoruas/callix-desafio-api)), que encapsula a [Launch Library 2](https://thespacedevs.com/llapi). A API precisa estar rodando para o front exibir os dados.

## Stack

| Ferramenta            | Uso                                                  |
| --------------------- | ---------------------------------------------------- |
| React 19 + TypeScript | UI e tipagem                                         |
| Vite                  | Servidor de desenvolvimento e build                  |
| Material UI (MUI)     | Componentes e tema escuro                            |
| TanStack Query        | Busca, cache, novas tentativas e paginação dos dados |
| PostHog               | Feature flags                                        |
| oxlint                | Lint                                                 |

## Como rodar

Requer Node.js 20.19+ ou 22.12+, por exigência do Vite.

```bash
npm install
cp .env.example .env   # ajuste as variáveis, se precisar
npm run dev            # http://localhost:5173
```

Outros scripts:

```bash
npm run build     # checagem de tipos (tsc -b) + build de produção em dist/
npm run preview   # serve o build localmente
npm run lint      # oxlint
```

Antes, suba a API (porta 3000 por padrão).

### Variáveis de ambiente

| Variável            | Padrão                      | Descrição                                                                                                 |
| ------------------- | --------------------------- | --------------------------------------------------------------------------------------------------------- |
| `VITE_API_BASE_URL` | `http://localhost:3000/api` | Endereço da API, já com o prefixo `/api`.                                                                 |
| `VITE_POSTHOG_KEY`  | vazio                       | Chave pública do projeto no PostHog. Sem ela, o PostHog não é iniciado e todas as flags ficam desligadas. |
| `VITE_POSTHOG_HOST` | `https://us.i.posthog.com`  | Instância do PostHog (US ou EU).                                                                          |
| `VITE_BASE_PATH`    | `/`                         | Caminho base onde o app é servido (opção `base` do Vite). Só mude se o app ficar num subcaminho.          |

As três primeiras são lidas num só lugar, [src/config/env.ts](src/config/env.ts). O resto do app nunca acessa `import.meta.env` diretamente. A `VITE_BASE_PATH` é lida no build, pelo [vite.config.ts](vite.config.ts) (com `loadEnv`, então vale tanto do `.env` quanto do ambiente).

## Estrutura

O código é organizado por funcionalidade (_feature_). Tudo de lançamentos fica em `src/features/launches`. O que é genérico fica em `lib`, `config` e `theme`.

```
src/
├── main.tsx                  # providers: PostHog, TanStack Query, tema do MUI
├── App.tsx                   # componente raiz (uma única página, sem roteador)
├── config/
│   ├── env.ts                # variáveis de ambiente tipadas
│   └── featureFlags.ts       # nomes das feature flags
├── lib/
│   ├── httpClient.ts         # GET com fetch + ApiError para status 4xx/5xx
│   ├── queryClient.ts        # regras padrão de cache do TanStack Query
│   └── posthog.ts            # inicialização do PostHog
├── theme/theme.ts            # tema escuro do MUI
└── features/launches/
    ├── types.ts              # modelo de domínio (Launch) usado pelos componentes
    ├── utils.ts              # formatação de datas
    ├── api/
    │   ├── launchesService.ts       # busca na API (tipos + launchesService)
    │   ├── dto.ts                   # formato JSON devolvido pela API
    │   └── mappers.ts               # conversão DTO → Launch
    ├── hooks/
    │   ├── useLaunches.ts    # hooks de dados (TanStack Query)
    │   ├── queryKeys.ts      # chaves de cache centralizadas
    │   └── useCountdown.ts   # contagem regressiva
    ├── components/           # cards, listas, chips, estados de carregamento/erro
    └── pages/LaunchesPage.tsx
```

## Arquitetura

O código é dividido em camadas, e cada uma só conversa com a seguinte. Por exemplo, quando a página exibe o próximo lançamento:

1. O **componente** (`NextLaunchCard`) chama o hook `useNextLaunch()`. Ele não sabe que existe uma API.
2. O **hook** (TanStack Query) controla o cache, as novas tentativas e os estados de carregamento e erro. Para buscar o dado, ele chama `launchesService.getNextLaunch()`.
3. O **`launchesService`** sabe qual rota chamar (`/launches/next`) e usa o `httpClient` para fazer o GET.
4. O **`httpClient`** faz a requisição com `fetch` e transforma respostas de erro em exceções.
5. A **API** responde com o JSON no formato dela (o DTO).
6. Na volta, o `launchesService` passa esse JSON pelo **mapper**, que o converte para o tipo `Launch`. É esse objeto que chega ao componente.

```
Componente  →  hook  →  launchesService  →  httpClient  →  API
    ↑                         │
    └──── Launch ←── mapper ←─┘   (o JSON da API é convertido antes de voltar)
```

Assim, cada parte pode mudar sem afetar as outras. Por exemplo, se o formato da API mudar, só o mapper precisa mudar.

### 1. DTO e modelo de domínio

- **DTOs** ([api/dto.ts](src/features/launches/api/dto.ts)) descrevem o JSON exatamente como a API devolve: objetos aninhados no formato da LL2.
- **`Launch`** ([types.ts](src/features/launches/types.ts)) é o formato plano que os componentes usam: `rocketName`, `location`, `imageUrl`...
- **Mappers** ([api/mappers.ts](src/features/launches/api/mappers.ts)) são o único ponto que conhece os dois formatos. Eles achatam os campos, escolhem os valores de exibição (como o nome completo do foguete) e aceitam os dois formatos de imagem que a LL2 já usou.

Se o contrato da API mudar, só os DTOs e os mappers precisam mudar. Os componentes não são afetados.

### 2. Camada de dados

[`launchesService`](src/features/launches/api/launchesService.ts) expõe quatro operações: `getNextLaunch`, `getLastLaunch`, `getUpcomingLaunches` e `getPreviousLaunches`. Cada uma faz o GET na API via [`httpClient`](src/lib/httpClient.ts) e converte a resposta com os mappers.

Os hooks são o único lugar que usa esse serviço: os componentes nunca chamam a API diretamente.

### 3. Hooks com TanStack Query

[hooks/useLaunches.ts](src/features/launches/hooks/useLaunches.ts) expõe um hook por informação:

| Hook                  | Tipo               | Comportamento                                                                   |
| --------------------- | ------------------ | ------------------------------------------------------------------------------- |
| `useNextLaunch`       | `useQuery`         | Recarrega a cada 60 s, porque a data do próximo lançamento muda com frequência. |
| `useLastLaunch`       | `useQuery`         | Usa as regras padrão de cache.                                                  |
| `useUpcomingLaunches` | `useInfiniteQuery` | Paginação com "Load more".                                                      |
| `usePreviousLaunches` | `useInfiniteQuery` | Paginação com "Load more".                                                      |

Regras padrão de cache ([lib/queryClient.ts](src/lib/queryClient.ts)):

- Os dados valem por 5 minutos (`staleTime`).
- Uma requisição que falha é repetida uma vez antes de mostrar o erro.
- O app não busca de novo só porque o usuário voltou para a aba.

O `signal` do TanStack Query chega até o `fetch`. Assim, uma requisição que deixa de ser necessária é cancelada.

As chaves de cache ficam centralizadas em [queryKeys.ts](src/features/launches/hooks/queryKeys.ts). Todas começam por `['launches']`, e o tamanho da página faz parte da chave das listas.

### 4. Paginação

As listas usam `useInfiniteQuery` com paginação por **offset/limit**, com **25 itens por página**:

1. A primeira página é buscada com `offset=0&limit=25`.
2. Cada clique em "Load more" busca a página seguinte. O próximo offset é calculado em `mapLaunchPage`: é o offset atual somado à quantidade de itens recebidos, enquanto não passar do total (`count`). Uma página vazia também encerra a lista, para evitar um laço de requisições.
3. As páginas são juntas numa lista única (`flattenPages`). Lançamentos repetidos são removidos: um lançamento cuja data mudou entre duas buscas poderia aparecer em duas páginas.
4. Quando não há próxima página, o botão some. A tela mostra "Showing X of Y".

Cada página nova gera uma requisição à API, e a API faz uma requisição à LL2 com o mesmo `offset`/`limit`.

### 5. Estados de carregamento, erro e vazio

O componente [`SectionState`](src/features/launches/components/SectionState.tsx) concentra o tratamento comum, na ordem: **carregando → erro → vazio → conteúdo**.

- **Carregando**: esqueletos (skeletons) com o mesmo formato do conteúdo final, para a página não "pular".
- **Erro**: alerta com botão "Retry".
- **Vazio**: mensagem informativa.

Cada seção desenha só o estado de sucesso.

Nas listas, uma falha ao carregar _mais_ páginas não apaga o que já foi carregado. O aviso aparece abaixo da grade, e o botão vira "Try again".

### 6. Feature flag (PostHog)

A flag **`show-image`** controla se os cards de próximo e último lançamento mostram a imagem. Os cards leem a flag com `useFeatureFlagEnabled(featureFlags.showImage, false)`.

O padrão é `false`, e ele vale em três casos: enquanto as flags carregam, quando `VITE_POSTHOG_KEY` não está definida e quando a flag está desligada. Assim, o app funciona normalmente sem PostHog.

O nome da flag fica centralizado em [config/featureFlags.ts](src/config/featureFlags.ts). O PostHog é iniciado com `person_profiles: 'identified_only'`, porque o app não tem login e não precisa criar perfis anônimos.

## Detalhes de interface

- **Tema escuro**, com azul como cor primária e laranja como secundária ([theme/theme.ts](src/theme/theme.ts)).
- **Layout responsivo**:
  - Destaques empilhados no celular e lado a lado (60/40) a partir de telas médias.
  - Grade das listas com 1, 2 ou 4 colunas, conforme a largura da tela.
- **Contagem regressiva**:
  - Atualizada a cada segundo.
  - Depois do horário previsto, continua contando para cima (T+).
  - Usa dígitos de largura fixa (`tabular-nums`), para o texto não "tremer".
  - Tem `aria-live="off"`, para leitores de tela não anunciarem cada segundo.
- **Datas** no idioma e fuso horário do navegador (`Intl.DateTimeFormat`).
- **Chip de situação** com cor por status (verde = ok, amarelo = atenção, vermelho = falha). O nome completo aparece no tooltip, e siglas desconhecidas usam a cor neutra.
- **Placeholder** com ícone quando o lançamento não tem imagem.
