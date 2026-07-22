export type MesNome = 'Março' | 'Abril' | 'Maio' | 'Junho' | 'Julho'

export type MesData = {
  mes: MesNome
  semanas: (number | null)[] // [S01, S02, S03, S04]
  total: number | null // null = mês em andamento / total não fechado
}

export type Mentor = {
  id: string
  nome: string
  qtdeMentorados: number
  metaMensal: number
  meses: MesData[]
  totalGeral: number // inclui sessões parciais do mês em andamento (Julho), mesmo com mes.total = null nesse mês
}
