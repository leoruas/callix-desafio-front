/**
 * Formatador de data e hora no idioma e fuso do navegador do usuário
 * (`undefined` = idioma padrão do navegador). Criado uma vez só e reutilizado,
 * pois instanciar Intl.DateTimeFormat a cada render é custoso.
 */
const dateTimeFormatter = new Intl.DateTimeFormat(undefined, {
  dateStyle: 'medium',
  timeStyle: 'short',
})

/** Converte uma data ISO (ex.: "2026-12-10T14:00:00Z") em texto legível no horário local. */
export const formatLaunchDate = (iso: string) => dateTimeFormatter.format(new Date(iso))
