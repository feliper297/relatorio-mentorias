'use client'

import { Fragment, useMemo, useState } from 'react'
import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import Card from '@/components/ui/Card'
import Select from '@/components/ui/Select'
import SearchInput from '@/components/ui/SearchInput'
import StatusBadge from '@/components/ui/StatusBadge'
import { MESES, getTableRows } from '@/lib/mentorias'
import type { GoalStatus } from '@/lib/mentorias'
import type { Mentor } from '@/types/mentoria'

const STATUS_OPTIONS: { label: string; value: GoalStatus | 'todos' }[] = [
  { label: 'Todos os status', value: 'todos' },
  { label: 'Atingiu meta', value: 'atingiu' },
  { label: 'Não atingiu', value: 'nao_atingiu' },
  { label: 'Em andamento', value: 'em_andamento' },
]

const CORES_LINHA = [
  '#2563eb',
  '#dc2626',
  '#16a34a',
  '#d97706',
  '#7c3aed',
  '#0891b2',
  '#db2777',
  '#65a30d',
  '#4b5563',
  '#0d9488',
]

type Aba = 'tabela' | 'grafico'

export default function MentoriasTable({ mentores }: { mentores: Mentor[] }) {
  const rows = useMemo(() => getTableRows(mentores), [mentores])

  const mentorOptions = useMemo(
    () => [{ label: 'Todos os mentores', value: 'todos' }, ...mentores.map(m => ({ label: m.nome, value: m.id }))],
    [mentores]
  )
  const mesOptions = [{ label: 'Todos os meses', value: 'todos' }, ...MESES.map(m => ({ label: m, value: m }))]

  const [mentorFiltro, setMentorFiltro] = useState('todos')
  const [mesFiltro, setMesFiltro] = useState('todos')
  const [statusFiltro, setStatusFiltro] = useState<GoalStatus | 'todos'>('todos')
  const [busca, setBusca] = useState('')
  const [expandido, setExpandido] = useState<string | null>(null)
  const [aba, setAba] = useState<Aba>('tabela')

  const filtradas = rows.filter(row => {
    if (mentorFiltro !== 'todos' && row.mentorId !== mentorFiltro) return false
    if (mesFiltro !== 'todos' && row.mes !== mesFiltro) return false
    if (statusFiltro !== 'todos' && row.status !== statusFiltro) return false
    if (busca && !row.mentorNome.toLowerCase().includes(busca.toLowerCase())) return false
    return true
  })

  const mentoresGrafico = useMemo(() => {
    const ids = Array.from(new Set(filtradas.map(row => row.mentorId)))
    return ids.map(id => ({ id, nome: rows.find(row => row.mentorId === id)!.mentorNome }))
  }, [filtradas, rows])

  const chartData = MESES.map(mesNome => {
    const ponto: Record<string, number | string | null> = { mes: mesNome }
    for (const mentor of mentoresGrafico) {
      const row = rows.find(r => r.mentorId === mentor.id && r.mes === mesNome)
      if (!row) {
        ponto[mentor.nome] = null
      } else if (row.sessoesRealizadas !== null) {
        ponto[mentor.nome] = row.sessoesRealizadas
      } else {
        // mês em andamento (ex.: Julho): usa o parcial das semanas já lançadas para a linha chegar até o mês atual
        const parcial = row.semanas.reduce((soma: number, s) => soma + (s ?? 0), 0)
        ponto[mentor.nome] = parcial
      }
    }
    return ponto
  })

  return (
    <Card className="p-5">
      <div className="mb-1 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-gray-700">Detalhamento por mentor e mês</h2>
        <div className="flex gap-1 rounded-lg border border-gray-200 p-0.5">
          <button
            type="button"
            onClick={() => setAba('tabela')}
            className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
              aba === 'tabela' ? 'bg-blue-600 text-white' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Tabela
          </button>
          <button
            type="button"
            onClick={() => setAba('grafico')}
            className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
              aba === 'grafico' ? 'bg-blue-600 text-white' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Gráfico
          </button>
        </div>
      </div>

      <div className="mb-4 mt-3 flex flex-wrap items-end gap-3">
        <SearchInput value={busca} onChange={setBusca} placeholder="Buscar mentor..." />
        <Select label="Mentor" value={mentorFiltro} onChange={setMentorFiltro} options={mentorOptions} />
        <Select label="Mês" value={mesFiltro} onChange={setMesFiltro} options={mesOptions} />
        <Select
          label="Status"
          value={statusFiltro}
          onChange={v => setStatusFiltro(v as GoalStatus | 'todos')}
          options={STATUS_OPTIONS}
        />
      </div>

      {aba === 'grafico' ? (
        filtradas.length === 0 ? (
          <p className="py-6 text-center text-sm text-gray-400">Nenhum registro encontrado para os filtros selecionados.</p>
        ) : (
          <ResponsiveContainer width="100%" height={340}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="mes" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} allowDecimals={false} />
              <Tooltip />
              <Legend />
              {mentoresGrafico.map((mentor, i) => (
                <Line
                  key={mentor.id}
                  type="monotone"
                  dataKey={mentor.nome}
                  stroke={CORES_LINHA[i % CORES_LINHA.length]}
                  strokeWidth={2}
                  dot
                  connectNulls
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        )
      ) : (
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="border-b border-gray-200 text-gray-500">
              <th className="py-2 pr-4 font-medium">Mentor</th>
              <th className="py-2 pr-4 font-medium">Mês</th>
              <th className="py-2 pr-4 font-medium">Mentorados</th>
              <th className="py-2 pr-4 font-medium">Sessões</th>
              <th className="py-2 pr-4 font-medium">Meta</th>
              <th className="py-2 pr-4 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {filtradas.map(row => {
              const key = `${row.mentorId}-${row.mes}`
              const isExpandida = expandido === key
              return (
                <Fragment key={key}>
                  <tr
                    onClick={() => setExpandido(isExpandida ? null : key)}
                    onKeyDown={e => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        setExpandido(isExpandida ? null : key)
                      }
                    }}
                    tabIndex={0}
                    role="button"
                    aria-expanded={isExpandida}
                    className="cursor-pointer border-b border-gray-100 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-inset"
                  >
                    <td className="py-2 pr-4 text-gray-900">{row.mentorNome}</td>
                    <td className="py-2 pr-4 text-gray-600">{row.mes}</td>
                    <td className="py-2 pr-4 text-gray-600">{row.qtdeMentorados}</td>
                    <td
                      className={`py-2 pr-4 font-medium ${
                        row.status === 'atingiu'
                          ? 'text-green-700'
                          : row.status === 'nao_atingiu'
                            ? 'text-red-700'
                            : 'text-gray-900'
                      }`}
                    >
                      {row.sessoesRealizadas ?? '—'}
                    </td>
                    <td className="py-2 pr-4 text-gray-600">{row.metaMensal}</td>
                    <td className="py-2 pr-4">
                      <StatusBadge status={row.status} />
                    </td>
                  </tr>
                  {isExpandida && (
                    <tr className="border-b border-gray-100 bg-gray-50">
                      <td colSpan={6} className="py-2 pr-4 text-xs text-gray-500">
                        <span className="font-semibold text-gray-700">Semanas:</span>
                        <span className="ml-2 inline-flex flex-wrap gap-x-6 gap-y-1">
                          {row.semanas.map((s, i) => (
                            <span key={i}>
                              <span className="font-semibold text-gray-700">Semana {i + 1}:</span> {s ?? '—'}
                            </span>
                          ))}
                        </span>
                      </td>
                    </tr>
                  )}
                </Fragment>
              )
            })}
          </tbody>
        </table>
        {filtradas.length === 0 && (
          <p className="py-6 text-center text-sm text-gray-400">Nenhum registro encontrado para os filtros selecionados.</p>
        )}
      </div>
      )}
    </Card>
  )
}
