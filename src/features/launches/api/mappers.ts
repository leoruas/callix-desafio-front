/**
 * Conversão do formato da API (DTO) para o modelo do app (Launch).
 *
 * Achata os objetos aninhados da LL2 em campos simples (ex.: `pad.location.name`
 * → `location`) e escolhe valores de exibição (ex.: o nome completo do foguete).
 * É o único lugar que conhece os dois formatos.
 */
import type { Launch } from '../types'
import type { LaunchDto, PaginatedDto } from './dto'
import type { LaunchPage } from './launchesService'

/** Extrai a URL da imagem, aceitando o formato antigo (string) e o atual (objeto). */
function mapImage(image: LaunchDto['image']): string | null {
  if (!image) return null
  return typeof image === 'string' ? image : image.image_url
}

export function mapLaunch(dto: LaunchDto): Launch {
  return {
    id: dto.id,
    name: dto.name,
    missionName: dto.mission?.name ?? null,
    missionDescription: dto.mission?.description ?? null,
    net: dto.net,
    status: { abbrev: dto.status.abbrev, name: dto.status.name },
    // Prefere o nome completo do foguete (ex.: "Falcon 9 Block 5") ao curto ("Falcon 9").
    rocketName: dto.rocket.configuration.full_name ?? dto.rocket.configuration.name,
    providerName: dto.launch_service_provider.name,
    padName: dto.pad.name,
    location: dto.pad.location.name,
    imageUrl: mapImage(dto.image),
  }
}

export const mapLaunches = (dtos: LaunchDto[]): Launch[] => dtos.map(mapLaunch)

/**
 * Converte uma resposta paginada. O próximo `offset` é o atual somado à
 * quantidade de itens recebidos, enquanto não passar do total (`count`).
 * Página vazia também encerra a lista, evitando pedir páginas sem fim.
 */
export function mapLaunchPage(page: PaginatedDto<LaunchDto>, offset: number): LaunchPage {
  const nextOffset = offset + page.results.length
  return {
    launches: mapLaunches(page.results),
    total: page.count,
    nextOffset: page.results.length > 0 && nextOffset < page.count ? nextOffset : null,
  }
}
