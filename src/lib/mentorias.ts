import mentoresJson from '../../data/mentorias.json'
import type { Mentor, MesData, MesNome } from '@/types/mentoria'

export const MESES: MesNome[] = ['Março', 'Abril', 'Maio', 'Junho', 'Julho']

export function getMentores(): Mentor[] {
  return mentoresJson as Mentor[]
}

export type Overview = {
  totalSessoes: number
  mentoresAtivos: number
  mentoradosAtendidos: number
  taxaAtingimento: number
}

// Nota: totalGeral (usado em getMentorRanking) inclui sessões parciais de meses em
// andamento (ex.: Julho), mas getOverview/getMonthlyTrend somam apenas meses fechados
// (mes.total !== null). Por isso os números não batem exatamente durante um mês em
// andamento — é intencional (ver docs/2026-07-22-mentorship-dashboard-design.md).
export function getOverview(mentores: Mentor[]): Overview {
  let totalSessoes = 0
  let mentoradosAtendidos = 0
  let mesesFechados = 0
  let mesesAtingiram = 0

  for (const mentor of mentores) {
    mentoradosAtendidos += mentor.qtdeMentorados
    for (const mes of mentor.meses) {
      if (mes.total !== null) {
        totalSessoes += mes.total
        mesesFechados += 1
        if (mes.total >= mentor.metaMensal) mesesAtingiram += 1
      }
    }
  }

  const taxaAtingimento = mesesFechados > 0 ? Math.round((mesesAtingiram / mesesFechados) * 100) : 0

  return {
    totalSessoes,
    mentoresAtivos: mentores.length,
    mentoradosAtendidos,
    taxaAtingimento,
  }
}

export type MonthlyTrendPoint = {
  mes: MesNome
  sessoes: number
  meta: number | null
}

export function getMonthlyTrend(mentores: Mentor[]): MonthlyTrendPoint[] {
  return MESES.map(mesNome => {
    let sessoes = 0
    let metaTotal = 0
    let temFechado = false
    for (const mentor of mentores) {
      const mesData = mentor.meses.find(m => m.mes === mesNome)
      if (mesData && mesData.total !== null) {
        sessoes += mesData.total
        metaTotal += mentor.metaMensal
        temFechado = true
      }
    }
    return { mes: mesNome, sessoes, meta: temFechado ? metaTotal : null }
  })
}

export type RankingEntry = { nome: string; totalGeral: number }

export function getMentorRanking(mentores: Mentor[]): RankingEntry[] {
  return [...mentores]
    .sort((a, b) => b.totalGeral - a.totalGeral)
    .map(m => ({ nome: m.nome, totalGeral: m.totalGeral }))
}

export type GoalStatus = 'atingiu' | 'nao_atingiu' | 'em_andamento'

export function getStatus(mes: Pick<MesData, 'total'>, metaMensal: number): GoalStatus {
  if (mes.total === null) return 'em_andamento'
  return mes.total >= metaMensal ? 'atingiu' : 'nao_atingiu'
}

export type GoalAdherenceSlice = { status: string; value: number; statusKey: GoalStatus }

export function getGoalAdherence(mentores: Mentor[]): GoalAdherenceSlice[] {
  let atingiu = 0
  let naoAtingiu = 0
  let emAndamento = 0

  for (const mentor of mentores) {
    for (const mes of mentor.meses) {
      const status = getStatus(mes, mentor.metaMensal)
      if (status === 'atingiu') atingiu += 1
      else if (status === 'nao_atingiu') naoAtingiu += 1
      else emAndamento += 1
    }
  }

  return [
    { status: 'Atingiu meta', value: atingiu, statusKey: 'atingiu' },
    { status: 'Não atingiu', value: naoAtingiu, statusKey: 'nao_atingiu' },
    { status: 'Em andamento', value: emAndamento, statusKey: 'em_andamento' },
  ]
}

export type MentorMonthRow = {
  mentorId: string
  mentorNome: string
  mes: MesNome
  qtdeMentorados: number
  sessoesRealizadas: number | null
  metaMensal: number
  status: GoalStatus
  semanas: (number | null)[]
}

export function getTableRows(mentores: Mentor[]): MentorMonthRow[] {
  const rows: MentorMonthRow[] = []
  for (const mentor of mentores) {
    for (const mes of mentor.meses) {
      rows.push({
        mentorId: mentor.id,
        mentorNome: mentor.nome,
        mes: mes.mes,
        qtdeMentorados: mentor.qtdeMentorados,
        sessoesRealizadas: mes.total,
        metaMensal: mentor.metaMensal,
        status: getStatus(mes, mentor.metaMensal),
        semanas: mes.semanas,
      })
    }
  }
  return rows
}
