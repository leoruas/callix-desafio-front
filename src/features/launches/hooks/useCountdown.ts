/**
 * Contagem regressiva até uma data, atualizada a cada segundo.
 * Depois que a data passa, continua contando para cima (T+), como nas transmissões de lançamento.
 */
import { useEffect, useState } from 'react'

export interface Countdown {
  days: number
  hours: number
  minutes: number
  seconds: number
  /** True quando a data-alvo já passou (a contagem passa a ser T+). */
  isPast: boolean
}

/** Divide a diferença entre o alvo e agora em dias, horas, minutos e segundos. */
function compute(targetMs: number, nowMs: number): Countdown {
  const diff = targetMs - nowMs
  // Usa o valor absoluto para a mesma conta servir antes (T-) e depois (T+) do alvo.
  const abs = Math.abs(diff)
  const totalSeconds = Math.floor(abs / 1000)
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
    isPast: diff <= 0,
  }
}

/** Devolve a contagem até `targetIso`, ou null se não houver data ou ela for inválida. */
export function useCountdown(targetIso: string | undefined): Countdown | null {
  // Guarda o "agora"; mudar esse estado a cada segundo faz o componente renderizar de novo.
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    if (!targetIso) return
    // Atualiza o relógio a cada segundo e para o timer quando o componente sai da tela
    // ou quando a data-alvo muda.
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [targetIso])

  if (!targetIso) return null
  const target = Date.parse(targetIso)
  return Number.isNaN(target) ? null : compute(target, now)
}
