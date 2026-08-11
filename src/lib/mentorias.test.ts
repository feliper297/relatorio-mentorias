import { describe, expect, it } from 'vitest'
import {
  getOverview,
  getMonthlyTrend,
  getMentorRanking,
  getGoalAdherence,
  getTableRows,
  getStatus,
} from './mentorias'
import type { Mentor } from '@/types/mentoria'

const fixture: Mentor[] = [
  {
    id: 'ana',
    nome: 'Ana',
    qtdeMentorados: 2,
    metaMensal: 4,
    totalGeral: 8,
    meses: [
      { mes: 'Março', semanas: [null, null, null, 4], total: 4 },
      { mes: 'Abril', semanas: [null, 1, null, 1], total: 2 },
      { mes: 'Maio', semanas: [null, null, null, null], total: null },
      { mes: 'Junho', semanas: [null, null, null, null], total: null },
      { mes: 'Julho', semanas: [null, null, null, null], total: null },
    ],
  },
  {
    id: 'bruno',
    nome: 'Bruno',
    qtdeMentorados: 1,
    metaMensal: 2,
    totalGeral: 3,
    meses: [
      { mes: 'Março', semanas: [null, null, null, 1], total: 1 },
      { mes: 'Abril', semanas: [null, null, 2, null], total: 2 },
      { mes: 'Maio', semanas: [null, null, null, null], total: null },
      { mes: 'Junho', semanas: [null, null, null, null], total: null },
      { mes: 'Julho', semanas: [null, null, null, null], total: null },
    ],
  },
]

describe('getOverview', () => {
  it('soma sessões apenas dos meses fechados e calcula taxa de meta', () => {
    const result = getOverview(fixture)
    expect(result.totalSessoes).toBe(9) // 4+2+1+2
    expect(result.mentoresAtivos).toBe(2)
    expect(result.mentoradosAtendidos).toBe(8) // mentorados únicos (data/mentorados.json), independe dos mentores passados
    // fechados: Ana Mar(4>=4 atingiu), Ana Abr(2<4 não), Bruno Mar(1<2 não), Bruno Abr(2>=2 atingiu)
    // 2 de 4 fechados = 50%
    expect(result.taxaAtingimento).toBe(50)
  })

  it('não lança e retorna taxaAtingimento 0 quando não há mentores (divisão por zero)', () => {
    const result = getOverview([])
    expect(() => getOverview([])).not.toThrow()
    expect(result.totalSessoes).toBe(0)
    expect(result.mentoresAtivos).toBe(0)
    expect(result.mentoradosAtendidos).toBe(8) // lista de mentorados únicos é global, não depende de mentores
    expect(result.taxaAtingimento).toBe(0)
  })
})

describe('getStatus', () => {
  it('retorna em_andamento quando total é null', () => {
    expect(getStatus({ total: null }, 4)).toBe('em_andamento')
  })

  it('retorna atingiu quando total >= meta', () => {
    expect(getStatus({ total: 4 }, 4)).toBe('atingiu')
  })

  it('retorna nao_atingiu quando total < meta', () => {
    expect(getStatus({ total: 2 }, 4)).toBe('nao_atingiu')
  })

  it('usa metaOverride do mês quando presente, ignorando a meta padrão do mentor', () => {
    expect(getStatus({ total: 7, metaOverride: 6 }, 8)).toBe('atingiu')
    expect(getStatus({ total: 5, metaOverride: 6 }, 8)).toBe('nao_atingiu')
  })
})

describe('getMonthlyTrend', () => {
  it('soma sessões por mês e a meta total dos mentores com dado fechado', () => {
    const trend = getMonthlyTrend(fixture)
    const marco = trend.find(t => t.mes === 'Março')!
    expect(marco.sessoes).toBe(5) // 4+1
    expect(marco.meta).toBe(6) // 4+2
    const maio = trend.find(t => t.mes === 'Maio')!
    expect(maio.sessoes).toBe(0)
    expect(maio.meta).toBeNull()
  })
})

describe('getMentorRanking', () => {
  it('ordena mentores por totalGeral decrescente', () => {
    const ranking = getMentorRanking(fixture)
    expect(ranking.map(r => r.nome)).toEqual(['Ana', 'Bruno'])
  })
})

describe('getGoalAdherence', () => {
  it('conta status atingiu/não atingiu/em andamento entre todos mentor×mês', () => {
    const adherence = getGoalAdherence(fixture)
    const byKey = Object.fromEntries(adherence.map(a => [a.statusKey, a.value]))
    // 10 combinações mentor×mês (2 mentores x 5 meses); 4 fechadas, 6 em andamento
    expect(byKey.atingiu).toBe(2)
    expect(byKey.nao_atingiu).toBe(2)
    expect(byKey.em_andamento).toBe(6)
  })

  it('mentor com todos os meses em null contribui 0 para atingiu/não atingiu e soma em em_andamento, sem lançar', () => {
    const mentorTodoNull: Mentor = {
      id: 'carla',
      nome: 'Carla',
      qtdeMentorados: 1,
      metaMensal: 3,
      totalGeral: 0,
      meses: [
        { mes: 'Março', semanas: [null, null, null, null], total: null },
        { mes: 'Abril', semanas: [null, null, null, null], total: null },
        { mes: 'Maio', semanas: [null, null, null, null], total: null },
        { mes: 'Junho', semanas: [null, null, null, null], total: null },
        { mes: 'Julho', semanas: [null, null, null, null], total: null },
      ],
    }
    const adherence = getGoalAdherence([mentorTodoNull])
    const byKey = Object.fromEntries(adherence.map(a => [a.statusKey, a.value]))
    expect(byKey.atingiu).toBe(0)
    expect(byKey.nao_atingiu).toBe(0)
    expect(byKey.em_andamento).toBe(5)
  })
})

describe('getTableRows', () => {
  it('gera uma linha por mentor x mês com status correto', () => {
    const rows = getTableRows(fixture)
    expect(rows).toHaveLength(10)
    const anaMarco = rows.find(r => r.mentorId === 'ana' && r.mes === 'Março')!
    expect(anaMarco.status).toBe('atingiu')
    expect(anaMarco.sessoesRealizadas).toBe(4)
  })
})
